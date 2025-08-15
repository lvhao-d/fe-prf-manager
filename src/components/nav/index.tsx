"use client";

import { Layout, Button, Typography } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { useRecoilState } from "recoil";
import { authState } from "../../states/authState";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "./index.module.scss";

const { Header } = Layout;
const { Title } = Typography;

interface AppHeaderProps {
  collapsed: boolean;
  toggle: () => void;
}

export default function AppHeader({ collapsed, toggle }: AppHeaderProps) {
  const [auth, setAuth] = useRecoilState(authState);
  const router = useRouter();

  useEffect(() => {
    const store = localStorage.getItem("auth");
    if (store) {
      setAuth(JSON.parse(store));
    }
  }, [setAuth]);

  const handleLogout = () => {
    setAuth(null);
    localStorage.removeItem("auth");
    router.push("/sign-in");
  };
  return (
    <Header className={styles.container}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={toggle}
          style={{ color: "#fff" }}
        />
        <Title level={4} style={{ color: "#fff", margin: "0 0 0 10px" }}>
          Dashboard
        </Title>
      </div>
      {auth && (
        <div style={{ display: "flex", alignItems: "center" }}>
          <p style={{ color: "#fff", marginRight: "10px" }}>
            Hello, {auth.username}
          </p>

          <Button type="primary" danger onClick={handleLogout}>
            Logout
          </Button>
        </div>
      )}
    </Header>
  );
}
