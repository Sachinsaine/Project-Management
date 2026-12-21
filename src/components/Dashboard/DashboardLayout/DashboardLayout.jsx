import { Dashboard } from "../../../Pages/Dashboard/Dashboard";
import { Sidebar } from "../Sidebar/Sidebar";
import { Topbar } from "../Topbar/Topbar";

import styles from "./dashboardlayout.module.css";

export const DashboardLayout = () => {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.main}>
        <Topbar />

        <div className={styles.content}>
          <Dashboard />
        </div>
      </div>
    </div>
  );
};
