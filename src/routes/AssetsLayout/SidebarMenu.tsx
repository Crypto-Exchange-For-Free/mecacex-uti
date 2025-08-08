import React from "react";
import { Menu } from "antd";
import { useLocation, matchPath, NavLink } from "react-router-dom";
import { assetRoutes } from "./assetRoutes";
import { useTranslate } from "hooks/useTranslate";

export const SidebarMenu = ({ collapsed }: { collapsed: boolean }) => {
    const location = useLocation();
    const translate = useTranslate();
    const selectedKey = (() => {
        for (const group of assetRoutes) {
            for (const item of group.items) {
                if (matchPath(location.pathname, { path: item.path, exact: true })) {
                    return item.key;
                }
            }
        }
        return "";
    })();

    return (
        <Menu
            className="wallet-sidebar-menu"
            mode="vertical"
            selectedKeys={[selectedKey]}
            style={{ height: "100%", borderRight: 0 }}
            inlineCollapsed={collapsed}
        >
            {assetRoutes.map((group) => (
                <Menu.ItemGroup 
                    key={group.section} 
                    title={
                        <span>
                            {group.icon}
                            {!collapsed && <span style={{ marginLeft: 8 }}>{translate(group.section)}</span>}
                        </span>
                    }
                >
                    {group.items.map((item) => (
                        <Menu.Item 
                            key={item.key} 
                            icon={item.icon} 
                            title={null} // Disabling tooltip/popover
                        >
                            <NavLink to={item.to}>
                                {!collapsed && translate(item.label)}
                            </NavLink>
                        </Menu.Item>
                    ))}
                </Menu.ItemGroup>
            ))}
        </Menu>
    );
};
