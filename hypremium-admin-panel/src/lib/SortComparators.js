import moment from 'moment';

export const alphaCompare = (sortColumn, sortDirection) => {
	return (a, b) => {
		const data = Object.keys(a).reduce((acc, curr) => {
			if (curr === 'name') {
				return {
					...acc,
					[curr]: a.name.props.children,
				};
			} else {
				return {
					...acc,
					[curr]: a[curr],
				};
			}
		}, {});

		const datab = Object.keys(b).reduce((acc, curr) => {
			if (curr === 'name') {
				return {
					...acc,
					[curr]: b.name.props.children,
				};
			} else {
				return {
					...acc,
					[curr]: a[curr],
				};
			}
		}, {});
		const columnA = data[sortColumn].toUpperCase().trim();
		const columnB = datab[sortColumn].toUpperCase().trim();
		if (sortDirection === 'ASC') {
		  return columnA > columnB ? 1 : -1;
		} else if (sortDirection === 'DESC') {
		  return columnA < columnB ? 1 : -1;
		}
	};
};

export const numCompare = (sortColumn, sortDirection) => (a, b) => {
  if (sortDirection === 'ASC') {
    return a[sortColumn] > b[sortColumn] ? 1 : -1;
  } else if (sortDirection === 'DESC') {
    return a[sortColumn] < b[sortColumn] ? 1 : -1;
  }
};

export const dateCompare = (sortColumn, sortDirection) => (a, b) => {
  const columnA = moment(a[sortColumn]);
  const columnB = moment(b[sortColumn]);
  if (sortDirection === 'ASC') {
    return columnA.diff(columnB) > 0 ? 1 : -1;
  } else if (sortDirection === 'DESC') {
    return columnA.diff(columnB) > 0 ? -1 : 1;
  }
};
