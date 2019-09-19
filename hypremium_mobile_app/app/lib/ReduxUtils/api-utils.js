import merge from 'deepmerge';
import { reportError } from '../utils/ErrorHandling/ErrorHandling';
import { partitionNotifications } from '../../lib/utils/NotificationUtils';

/* Initial States */
export const baseObjectState = {
  loaded: false,
  data: {},
};

export const baseArrayState = {
  loaded: false,
  data: { offset: 0, limit: 20, count: 0, results: [] },
};

export const basePaginatedState = {
  loaded: false,
  data: [],
};

/* Thunks */
export function createRefreshAction({
  reset,
  request,
  receive,
  defaultState = [],
}) {
  return (...args) => async dispatch => {
    await dispatch(reset());
    const response = await dispatch(request(...args)).catch(err => {
      dispatch(reportError(err));
      return defaultState;
    });
    if (response) {
      await dispatch(receive(response));
    }
    return response;
  };
}

export function createBulkRefreshAction(refreshTasks) {
  return (...args) => async dispatch => {
    const bulkReset = refreshTasks.map(task => dispatch(task.reset()));
    await Promise.all(bulkReset);

    const bulkRequest = refreshTasks.map((task, i) =>
      dispatch(task.request(...(args[i] || []))),
    );
    const responses = await Promise.all(bulkRequest).catch(() =>
      refreshTasks.map(task => task.defaultState || []),
    );

    const bulkReceive = refreshTasks.map((task, i) =>
      dispatch(task.receive(responses[i])),
    );
    await Promise.all(bulkReceive);

    return responses;
  };
}

export const DEFAULT_PAGE_SIZE = 20;

export function paginatorBuilder({ reset, request, receive }) {
  const fetchPage = (offset, limit, options) => async dispatch => {
    const result = await dispatch(request({ offset, limit, ...options }));
    return result;
  };
  return limit => ({
    limit: limit || DEFAULT_PAGE_SIZE,
    offset: 0,
    count: 0,
    getlastPageNumber() {
      return Math.ceil(this.count / this.offset);
    },
    hasMoreResults() {
      return this.offset < this.count;
    },
    getPage(pageNumber, options = {}) {
      return async dispatch => {
        await dispatch(reset());
        const response = await dispatch(
          fetchPage(this.limit * pageNumber, this.limit, options),
        );
        this.offset = response.offset + this.limit;
        this.count = response.count;
        await dispatch(receive(response.results));
        return response.results;
      };
    },
    getNextPage(options = {}) {
      return async dispatch => {
        await dispatch(reset());
        const response = await dispatch(
          fetchPage(this.offset, this.limit, options),
        );
        this.offset = response.offset + this.limit;
        this.count = response.count;
        await dispatch(receive(response.results));
        return response.results;
      };
    },
    appendNextPage(prevData, options = {}) {
      return async dispatch => {
        const response = await dispatch(
          fetchPage(this.offset, this.limit, options),
        );
        this.offset = response.offset + this.limit;
        this.count = response.count;
        await dispatch(receive([...prevData, ...response.results]));
        return response.results;
      };
    },
    reset(options = {}) {
      return this.getPage(0, options);
    },
  });
}

/*
  Listings depend on extra data outside of results, price_info.
  To not overcomplicate the above paginator, a ListingsPaginator was made.
 */

export function listingsPaginatorBuilder({ reset, request, receive }) {
  const fetchPage = (offset, limit, options) => async dispatch => {
    const result = await dispatch(request({ offset, limit, ...options }));
    return result;
  };
  return limit => ({
    idSet: new Set(),
    limit: limit || DEFAULT_PAGE_SIZE,
    offset: 0,
    count: 0,
    getlastPageNumber() {
      return Math.ceil(this.count / this.offset);
    },
    hasMoreResults() {
      return this.offset < this.count;
    },
    getPage(pageNumber, options = {}) {
      return async dispatch => {
        await dispatch(reset());
        const response = await dispatch(
          fetchPage(this.limit * pageNumber, this.limit, options),
        );
        this.offset = response.offset + this.limit;
        this.count = response.count;
        const data = response.results.reduce((acc, listing) => {
          if (this.idSet.has(listing.id)) {
            return acc;
          }
          this.idSet.add(listing.id);
          return [...acc, listing];
        }, []);
        const listings = { ...response, results: data };
        await dispatch(receive(listings));
        return response;
      };
    },
    getNextPage(options = {}) {
      return async dispatch => {
        await dispatch(reset());
        const response = await dispatch(
          fetchPage(this.offset, this.limit, options),
        );
        this.offset = response.offset + this.limit;
        this.count = response.count;
        const data = response.results.reduce((acc, listing) => {
          if (this.idSet.has(listing.id)) {
            return acc;
          }
          this.idSet.add(listing.id);
          return [...acc, listing];
        }, []);
        const listings = { ...response, results: data };
        await dispatch(receive(listings));
        return response;
      };
    },
    appendNextPage(prevData, options = {}) {
      return async dispatch => {
        const response = await dispatch(
          fetchPage(this.offset, this.limit, options),
        );
        this.offset = response.offset + this.limit;
        this.count = response.count;
        const data = response.results.reduce((acc, listing) => {
          if (this.idSet.has(listing.id)) {
            return acc;
          }
          this.idSet.add(listing.id);
          return [...acc, listing];
        }, []);
        const listings = { ...response, results: data };

        await dispatch(
          receive({
            results: [...prevData.results, ...listings.results],
            price_info: merge(prevData.priceInfo, response.price_info),
          }),
        );

        return response.results;
      };
    },
    reset(options = {}) {
      this.idSet = new Set();
      return this.getPage(0, options);
    },
  });
}

/*
  The main reason to make a seperate paginator is to ensure that the data that
  goes into the receive action looks like: { new: [...], earlier: [...]}
*/
export function notificationPaginatorBuilder({ reset, request, receive }) {
  const fetchPage = (offset, limit, options) => async dispatch => {
    const result = await dispatch(request({ offset, limit, ...options }));
    return result;
  };

  return limit => {
    const base = paginatorBuilder({ reset, request, receive })(limit);

    base.getPage = (pageNumber, options = {}) => async dispatch => {
      await dispatch(reset());
      const response = await dispatch(
        fetchPage(base.limit * pageNumber, base.limit, options),
      );
      base.offset = response.offset + base.limit;
      base.count = response.count;

      const [recent, earlier] = partitionNotifications(response.results);

      await dispatch(receive({ new: recent, earlier }));
      return response.results;
    };

    base.appendNextPage = (currentData, options = {}) => async dispatch => {
      let { recent, earlier } = currentData;
      const response = await dispatch(
        fetchPage(base.offset, base.limit, options),
      );
      base.offset = response.offset + base.limit;
      base.count = response.count;

      if (earlier.length > 0) {
        earlier = [...earlier, ...response.results];
      } else {
        const [newRecent, newEarlier] = partitionNotifications(
          response.results,
        );

        recent = [...recent, ...newRecent];
        earlier = newEarlier;
      }

      await dispatch(receive({ new: recent, earlier }));
      return response.results;
    };

    return base;
  };
}

/*
  Listings depend on extra data outside of results, price_info.
  To not overcomplicate the above paginator, a ListingsPaginator was made.
 */

export function newPaginatorBuilder({ reset, request, receive }) {
  const fetchPage = (offset, limit, options) => async dispatch => {
    const result = await dispatch(request({ offset, limit, ...options }));
    return result;
  };
  return limit => ({
    limit: limit || DEFAULT_PAGE_SIZE,
    offset: 0,
    count: 0,
    getlastPageNumber() {
      return Math.ceil(this.count / this.offset);
    },
    hasMoreResults() {
      return this.offset < this.count;
    },
    getPage(pageNumber, options = {}) {
      return async dispatch => {
        await dispatch(reset());
        const response = await dispatch(
          fetchPage(this.limit * pageNumber, this.limit, options),
        );
        this.offset = this.offset + this.limit;
        this.count = response.count;
        await dispatch(receive(response));
        return response;
      };
    },
    getNextPage(options = {}) {
      return async dispatch => {
        await dispatch(reset());
        const response = await dispatch(
          fetchPage(this.offset, this.limit, options),
        );
        this.offset = this.offset + this.limit;
        this.count = response.count;
        await dispatch(receive(response.results));
        return response.results;
      };
    },
    appendNextPage(prevData, options = {}) {
      return async dispatch => {
        const response = await dispatch(
          fetchPage(this.offset, this.limit, options),
        );

        this.count = response.count;
        const results = [...prevData.results, ...response.results];
        this.offset = results.length;
        await dispatch(
          receive({
            ...response,
            offset: this.offset,
            results,
          }),
        );
        return response;
      };
    },
    reset(options = {}) {
      return this.getPage(0, options);
    },
  });
}
