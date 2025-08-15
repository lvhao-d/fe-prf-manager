import { Layout } from "antd";
import SideMenu from "../components/sideMenu";
// import Header from "./components/header";
import { useState } from "react";
import { Content } from "antd/es/layout/layout";
import AppHeader from "../components/nav";
import style from "./index.module.scss";

type Props = {
  children: React.ReactNode;
};

const CustomLayout = (props: Props) => {
  const [collapsed, setCollapsed] = useState(false);

  const toggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout className={style.container}>
      <AppHeader collapsed={collapsed} toggle={toggle} />

      <Layout>
        <SideMenu collapsed={collapsed} />
        {/* <Header /> */}
        <Content>{props.children}</Content>
      </Layout>
    </Layout>
  );
};

export default CustomLayout;
