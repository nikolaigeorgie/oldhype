export const ACTIVATE_LOADING = 'ACTIVATE_LOADING';
export const DEACTIVATE_LOADING = 'DEACTIVATE_LOADING';

export const activateLoading = () => ({
  type: ACTIVATE_LOADING,
});

export const deactivateLoading = () => ({
  type: DEACTIVATE_LOADING,
});
