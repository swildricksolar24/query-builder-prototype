import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PrototypeProvider } from './prototype/store';
import { PrototypeBar } from './prototype/PrototypeBar';
import { ToastHost } from './prototype/toast';
import { NotBuilt } from './screens/NotBuilt';

// One chunk per screen (06 includes 05, 08 includes 07)
const AddTheOrdersMenu = lazy(() => import('./screens/01-add-the-orders-menu'));
const ConnectADatabase = lazy(() => import('./screens/02-connect-a-database'));
const PickATable = lazy(() => import('./screens/03-pick-a-table'));
const SetDataRules = lazy(() => import('./screens/04-set-data-rules'));
const BuildTheQuery = lazy(() => import('./screens/05-build-the-query'));
const PublishTheReport = lazy(() => import('./screens/06-publish-the-report'));
const LiveOrdersTable = lazy(() => import('./screens/07-live-orders-table'));
const OrderDetailDrawer = lazy(() => import('./screens/08-order-detail-drawer'));

export function App() {
  return (
    <PrototypeProvider>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Navigate to="/navigation" replace />} />
          <Route path="/navigation" element={<AddTheOrdersMenu />} />
          <Route path="/data-sources/new" element={<ConnectADatabase />} />
          <Route path="/data-sources/solartopps" element={<PickATable />} />
          <Route path="/data-models/order-list" element={<SetDataRules />} />
          <Route path="/query-builder" element={<BuildTheQuery />} />
          <Route path="/query-builder/publish" element={<PublishTheReport />} />
          <Route path="/orders" element={<LiveOrdersTable />} />
          <Route path="/orders/:orderId" element={<OrderDetailDrawer />} />
          <Route path="/not-built/:section" element={<NotBuilt />} />
          <Route path="*" element={<Navigate to="/navigation" replace />} />
        </Routes>
      </Suspense>
      <PrototypeBar />
      <ToastHost />
    </PrototypeProvider>
  );
}
