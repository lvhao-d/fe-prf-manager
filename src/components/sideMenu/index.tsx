import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  MailOutlined,
  CloudServerOutlined,
  ClusterOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { useRouter } from "next/router";

const { Sider } = Layout;
const menuItems: MenuProps["items"] = [
  { key: "/dashboard", icon: <DashboardOutlined />, label: "Tổng quan" },
  { key: "/dashboard/agency", icon: <ClusterOutlined />, label: "Cơ quan" },
  { key: "/dashboard/warehouse", icon: <CloudServerOutlined />, label: "Kho" },
  {
    key: "/dashboard/record",
    icon: <MailOutlined />,
    label: "Hồ sơ",
  },
];

export default function AppSidebar({ collapsed }: { collapsed: boolean }) {
  const router = useRouter();
  const handleMenuClick = (e: { key: string }) => {
    if (!e.key.startsWith("sub")) {
      router.push(e.key);
    }
  };
  return (
    <Sider
      collapsible
      collapsed={collapsed}
      trigger={null}
      style={{ minHeight: "100vh" }}
    >
      <Menu
        theme="dark"
        mode="inline"
        items={menuItems}
        defaultSelectedKeys={[router.pathname]}
        onClick={handleMenuClick}
      />
    </Sider>
  );
}
