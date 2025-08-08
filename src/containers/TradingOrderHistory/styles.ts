import styled from 'styled-components';

export const OrderHistoryStyle = styled.div`
    height: 370px;
    margin-bottom: 3px;

    .td-tabs {
        height: 100%;
        display: flex;
        flex-direction: column;

        .td-tabs-nav {
            display: flex;
            align-items: center;
            border-bottom: 1px solid var(--border-item-color);

            /* background-color: var(--trading-header-background); */

            .td-tabs-extra-content {
                padding: 2px 10px;
                height: 24px;
                display: flex;
                align-items: center;
                margin-right: 10px;
                border-radius: 50px;
                background-color: var(--primary);
                color: black;

                .td-open-orders-tabs__cancel {
                    cursor: pointer;
                    /* :hover {
						color: var(--trading-button-color);
					} */
                    svg {
                        margin-left: 5px;
                    }
                }
            }
            .td-tabs-nav-wrap {
                flex: 1;
                .td-tabs-nav-list {
                    padding: 0px 13px;
                    display: flex;

                    .td-tabs-tab {
                        font-weight: 500;
                        padding: 5px 25px;
                        &.td-tabs-tab-active {
                            font-weight: 600;
                            background-color: var(--trading-body-background);
                            .td-tabs-tab-btn {
                                color: #fff;
                            }
                        }
                        :not(:last-child) {
                            margin-right: 24px;
                        }
                        .td-tabs-tab-btn {
                            color: #848e9c;
                            font-size: 14px;
                            padding: 5px 0;
                            outline: none;
                            cursor: pointer;
                        }
                    }
                }
            }
        }
        .td-tabs-content-holder {
            flex: 1;
            .td-tabs-content {
                height: 100%;
                .td-tabs-tabpane {
                    height: 100%;
                    outline: none;
                    padding: 8px 0;
                }
            }
        }
    }
`;

export const TableStyle = styled.table`
    width: 100%;
    table-layout: fixed;
    border-collapse: collapse;
    color: white;
    thead {
        color: #848e9c;
        tr {
            position: relative;
            th {
                border: none;
                text-align: left;
                font-weight: 500;
            }
        }
    }
    tbody {
        display: block;
        overflow: auto;
        width: 100%;
        height: 260px;
        td {
            border: none;
        }
    }
    tr {
        display: flex;
        th,
        td {
            flex: 1;
            padding: 3px 13px;
            :not(:first-child):not(:last-child) {
                text-align: right;
            }
            :last-child {
                text-align: center;
                svg {
                    cursor: pointer;
                }
            }
        }
    }
`;

export const OpenOrdersStyle = styled.div`
    height: 100%;
    margin-left: 24px;
    ${TableStyle} {
        tr {
            th,
            td {
                :not(:first-child):not(:last-child) {
                    text-align: right;
                }
                :last-child {
                    text-align: center;
                    svg {
                        cursor: pointer;
                    }
                }
            }
        }
    }
`;

export const OrderHistoryListStyle = styled.div`
    margin-left: 24px;
    ${TableStyle} {
        tbody {
            height: 240px;
        }
        tr {
            th,
            td {
                :first-child {
                    flex: 2;
                }
            }
            td {
                .td-order-history-list-executed {
                    color: var(--system-yellow);
                }

                .td-order-history-list-canceled {
                    color: var(--system-red);
                }

                .td-order-history-list-opened {
                    color: var(--system-green);
                }
            }
        }
    }
`;
