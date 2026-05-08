import { takeEvery, takeLatest, call, put, select } from 'redux-saga/effects';
import {
  loadRequested, loadSucceeded, loadFailed,
  persistRequested,
  clearStorageRequested, clearStorageSucceeded,
  customerAdded, customerUpdated, customerRemoved,
  selectCustomers,
} from './reducers';
import { loadCustomers, saveCustomers, clearStorage } from './services';

function* handleLoad() {
  try {
    const list = yield call(loadCustomers);
    yield put(loadSucceeded(list));
  } catch (e) {
    yield put(loadFailed(String(e?.message ?? e)));
  }
}

function* handlePersist() {
  try {
    const list = yield select(selectCustomers);
    yield call(saveCustomers, list);
  } catch (e) {
    // swallow — UX impact is minor; log it for the dev console
    // eslint-disable-next-line no-console
    console.warn('persist failed', e);
  }
}

function* handleClear() {
  try {
    yield call(clearStorage);
    yield put(clearStorageSucceeded());
  } catch (e) {
    yield put(loadFailed(String(e?.message ?? e)));
  }
}

export default function* customersSaga() {
  yield takeLatest(loadRequested.type,         handleLoad);
  yield takeLatest(clearStorageRequested.type, handleClear);
  yield takeEvery(
    [customerAdded.type, customerUpdated.type, customerRemoved.type, persistRequested.type],
    handlePersist
  );
}
