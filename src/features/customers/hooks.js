import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loadRequested,
  selectCustomers,
  selectRegions,
  selectCustomersByRegion,
  selectCustomerById,
} from './reducers';

// Convenience hook: kick off the load on mount and expose the list/regions.
export function useCustomers() {
  const dispatch = useDispatch();
  const list     = useSelector(selectCustomers);
  const loaded   = useSelector((s) => s.customers.loaded);
  const error    = useSelector((s) => s.customers.error);

  useEffect(() => {
    if (!loaded) dispatch(loadRequested());
  }, [loaded, dispatch]);

  return { list, loaded, error };
}

export function useRegions()         { return useSelector(selectRegions); }
export function useRegionCustomers(r){ return useSelector(selectCustomersByRegion(r)); }
export function useCustomer(id)      { return useSelector(selectCustomerById(id)); }
