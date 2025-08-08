import React, { useState } from "react";
import { Layout, Button } from "antd";
import { useSelector } from "react-redux";
import { selectUserFetching, selectUserLoggedIn } from "modules";
import { Switch } from "react-router-dom";
import { PrivateRoute } from "routes/Layout";
import { SidebarMenu } from "./SidebarMenu";
import { assetRoutes } from "./assetRoutes";
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';  // Ant Design icons for collapsing and expanding the sidebar

const { Sider, Content } = Layout;

export const AssetsLayout = () => {
    const [collapsed, setCollapsed] = useState(false);  // State for collapse/expand
    const userLoading = useSelector(selectUserFetching);
    const isLoggedIn = useSelector(selectUserLoggedIn);

    // Handle sidebar collapse/expand
    const toggleCollapse = () => {
        setCollapsed(!collapsed);
    };

    return (
        <Layout style={{ minHeight: "100vh" }}>
            {/* Sidebar with collapsible functionality */}
            <Sider 
                width={250} 
                collapsible 
                collapsed={collapsed} 
                onCollapse={toggleCollapse} 
                trigger={null} // Disable the default trigger (arrow) for collapse
            >
                <SidebarMenu collapsed={collapsed} />
                {/* Collapse button without the default arrow */}
                <Button
                    className="sidebar-collapse-button"
                    type="text"
                    onClick={toggleCollapse}
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    style={{ position: 'absolute', top: 16, right: -16, zIndex: 10 }}
                />
            </Sider>
            <Layout>
                <Content>
                    <Switch>
                        {assetRoutes.flatMap((group) =>
                            group.items.map((item) => (
                                <PrivateRoute
                                    key={item.key}
                                    loading={userLoading}
                                    isLogged={isLoggedIn}
                                    path={item.path}
                                    exact
                                    component={item.component}
                                />
                            ))
                        )}
                    </Switch>
                </Content>
            </Layout>
        </Layout>
    );
};
