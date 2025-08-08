import styled from 'styled-components';

export const OrderStyle = styled.div`
    height: 100%;
    /* padding: 10px; */
    .td-tabs {
        display: flex;
        flex-direction: column;
        height: 100%;
        .td-tabs-tab {
            font-size: var(--fs-tab-child);
        }
        .td-tabs-tabpane {
            outline: none;
        }
        .td-tabs-nav {
            display: flex;
            padding: 0px 10px;
            /* border-bottom: 1px solid; */

            /* background-color: var(--trading-header-background); */
            .td-tabs-extra-content {
                height: auto;
                display: flex;
                align-items: center;
                justify-content: center;
                span {
                    color: #848e9c;
                    font-size: 14px;
                    margin-right: 5px;
                    line-height: 19px;
                    padding-right: 16px;
                }
                button {
                    outline: none;
                    padding: 2px 20px;
                    background-color: var(--primary);
                    color: black;
                    border: none;
                    border-radius: 5px;
                }
                .tutorial {
                    margin-left: 1rem;
                    a {
                        margin-left: 0.2rem;
                        text-decoration: none;
                        color: var(--primary);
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
                }
                .content-form-wrapper {
                    .content-form-buy,
                    .content-form-sell {
                        padding: 10px;
                        .title-block {
                            .title-block-left {
                                font-size: 1rem;
                                display: flex;
                                align-items: center;
                            }
                            .title-block-right {
                                font-size: 1rem;
                                color: white;
                                display: flex;
                                justify-content: flex-end;
                                align-items: center;
                            }
                        }
                        .input-group {
                            background: var(--main-background-color);
                            border-radius: 2px;
                            input,
                            span {
                                background: transparent;
                                font-size: 14px;
                                outline: none;
                                border: none;
                            }
                            ::first-child {
                                margin-bottom: 10px;
                            }
                            .input-group-prepend {
                                span {
                                    color: #fff;
                                }
                            }
                            .form-control {
                                color: #fff;
                                height: unset;
                                box-shadow: none;
                            }
                            .input-group-prepend,
                            .input-group-append {
                                width: 80px;
                                .input-group-text {
                                    display: block;
                                    text-align: center;
                                    padding: 5px 14px;
                                }
                            }
                            .input-group-append {
                                width: 70px;
                                span {
                                    color: #848e9c;
                                }
                            }
                        }
                        .ant-slider {
                            width: 97%;
                            margin: 20px auto;
                            .ant-slider-rail {
                                background-color: #282b3a;
                            }
                            .ant-slider-handle {
                                background-color: #848e9c;
                                border: solid 3px #fff;
                            }
                            .ant-slider-step {
                                .ant-slider-dot {
                                    background: #848e9c !important;
                                }
                            }
                        }
                        .submit-order {
                            font-size: 14px;
                            border-radius: 2px;
                            height: 40px;
                            span {
                                font-weight: bold;
                                color: #fff;
                            }
                        }
                        .logger-order {
                            height: 42px;
                            background: var(--profile-header-background-color);
                            border-radius: 100px;
                            span {
                                margin: 5px;
                                line-height: 32px;
                            }
                            a {
                                margin-top: 5px;
                                font-size: 14px;
                                color: var(--trading-button-color);
                                line-height: 32px;
                                :hover {
                                    color: #2fb67e;
                                }
                            }
                        }
                    }
                    .content-form-buy {
                        padding-right: 20px;
                        .submit-order {
                            background: #2fb67e;
                            border-radius: 100px;
                        }
                    }
                    .content-form-sell {
                        padding-left: 20px;
                        .submit-order {
                            background: var(--button-asks-background-color);
                            border-radius: 100px;
                        }
                    }
                }
                .btn-cancel {
                    opacity: 0.6;
                }
            }
        }
    }
`;
