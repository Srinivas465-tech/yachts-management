define("UsrYacht_FormPage", /**SCHEMA_DEPS*/["@creatio-devkit/common"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "Tabs",
				"values": {
					"styleType": "default",
					"mode": "tab",
					"bodyBackgroundColor": "primary-contrast-500",
					"selectedTabTitleColor": "auto",
					"tabTitleColor": "auto",
					"underlineSelectedTabColor": "auto",
					"headerBackgroundColor": "auto"
				}
			},
			{
				"operation": "merge",
				"name": "GeneralInfoTab",
				"values": {
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "Feed",
				"values": {
					"dataSourceName": "PDS",
					"entitySchemaName": "UsrYacht"
				}
			},
			{
				"operation": "merge",
				"name": "AttachmentList",
				"values": {
					"columns": [
						{
							"id": "7bf1ce68-ed4d-4547-873d-c7cfaf9ae2cf",
							"code": "AttachmentListDS_Name",
							"caption": "#ResourceString(AttachmentListDS_Name)#",
							"dataValueType": 28,
							"width": 200
						}
					]
				}
			},
			{
				"operation": "insert",
				"name": "Actions_Button",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Actions_Button_caption)#",
					"color": "outline",
					"iconPosition": "only-text",
					"menuItems": [],
					"clickMode": "menu",
					"clicked": {}
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MenuItem_q5tcri5",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MenuItem_q5tcri5_caption)#",
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "UsrYachtAverageTicketPrice",
							"processRunType": "ForTheSelectedPage",
							"saveAtProcessStart": true,
							"showNotification": true,
							"recordIdProcessParameterName": "YachtId"
						}
					}
				},
				"parentName": "Actions_Button",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MenuItem_YachtService",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MenuItem_YachtService_caption)#",
					"clicked": {
						"request": "usr.RunWebServiceRequest"
					}
				},
				"parentName": "Actions_Button",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PushMeButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(PushMeButton_caption)#",
					"color": "outline",
					"iconPosition": "left-icon",
					"icon": "copilot-rewrite-friendly-icon",
					"clicked": {
						"request": "usr.PushButtonRequest"
					},
					"clickMode": "default"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "UsrName",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.UsrName",
					"control": "$UsrName"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Price",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrPrice_2czzfzx",
					"control": "$PDS_UsrPrice_2czzfzx"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Image",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.ImageInput",
					"label": "$Resources.Strings.PDS_UsrImage_jeptzmo",
					"value": "$PDS_UsrImage_jeptzmo"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Input_plqrm78",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrYachtNumber_gplyzml",
					"control": "$PDS_UsrYachtNumber_gplyzml",
					"readonly": true
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TicketPrice",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 5,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrTicketPrice_rqqmfqz",
					"control": "$PDS_UsrTicketPrice_rqqmfqz",
					"visible": false
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "CaptainEmail",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 6,
						"rowSpan": 1
					},
					"type": "crt.EmailInput",
					"label": "$Resources.Strings.PDS_UsrCaptainEmail_x11rhxj",
					"control": "$PDS_UsrCaptainEmail_x11rhxj",
					"caption": "#ResourceString(CaptainEmail_caption)#",
					"readonly": true
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Length",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrLength_m9icwq4",
					"control": "$PDS_UsrLength_m9icwq4"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_xw0p4kz",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrCaptain_sypd6h2",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"listActions": [],
					"control": "$PDS_UsrCaptain_sypd6h2",
					"valueDetails": null
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "addRecord_63jsrwy",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_63jsrwy_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "ComboBox_xw0p4kz",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CrewCount",
				"values": {
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrCrewCount_uu5cfq5",
					"control": "$PDS_UsrCrewCount_uu5cfq5",
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					}
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DriveType",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrDriveType_p5x7l4r",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"listActions": [],
					"control": "$PDS_UsrDriveType_p5x7l4r",
					"valueDetails": null,
					"secondaryDisplayValue": "Description"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "addRecord_8wh5du7",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_8wh5du7_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "DriveType",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PassengerCount",
				"values": {
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrPassengerCount_5s44m2g",
					"control": "$PDS_UsrPassengerCount_5s44m2g",
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					}
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "YatchStatus",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrStatus_0nkiqni",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"listActions": [],
					"control": "$PDS_UsrStatus_0nkiqni",
					"valueDetails": "$YatchStatus_ValueDetails"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "addRecord_phxlezj",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_phxlezj_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "YatchStatus",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Comment",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrComment_w5koei8",
					"control": "$PDS_UsrComment_w5koei8"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Manager",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrManager_74k6iec",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"listActions": [],
					"control": "$PDS_UsrManager_74k6iec",
					"valueDetails": null
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "MultiSelect_kgnikkt",
				"values": {
					"type": "crt.MultiSelect",
					"label": "#ResourceString(MultiSelect_kgnikkt_label)#",
					"recordId": "$Id",
					"recordRelationColumnName": "UsrYacht",
					"selectSchemaName": "UsrCategoryInYacht",
					"selectColumnName": "UsrCategory",
					"labelPosition": "auto",
					"placeholder": "",
					"tooltip": "",
					"required": false
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TabContainer_z4tin1a",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "#ResourceString(TabContainer_z4tin1a_caption)#",
					"iconPosition": "only-text"
				},
				"parentName": "Tabs",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_xs7d0pm",
				"values": {
					"type": "crt.GridContainer",
					"items": [],
					"rows": "minmax(32px, max-content)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					}
				},
				"parentName": "TabContainer_z4tin1a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_3qwttfq",
				"values": {
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_3qwttfq_title)#",
					"toggleType": "default",
					"togglePosition": "before",
					"expanded": true,
					"labelColor": "auto",
					"fullWidthHeader": false,
					"titleWidth": 20,
					"padding": {
						"top": "small",
						"bottom": "small",
						"left": "none",
						"right": "none"
					},
					"alignItems": "stretch"
				},
				"parentName": "TabContainer_z4tin1a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_8hc4ecy",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_3qwttfq",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FlexContainer_bbt34nn",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"gap": "none",
					"alignItems": "center",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "GridContainer_8hc4ecy",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetailAddBtn_7hu14xb",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailAddBtn_7hu14xb_caption)#",
					"icon": "add-button-icon",
					"iconPosition": "only-icon",
					"size": "medium",
					"clicked": {
						"request": "crt.CreateRecordRequest",
						"params": {
							"entityName": "UsrYachtRental",
							"defaultValues": [
								{
									"attributeName": "UsrYacht",
									"value": "$Id"
								}
							]
						}
					}
				},
				"parentName": "FlexContainer_bbt34nn",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetailRefreshBtn_hlfrmz4",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailRefreshBtn_hlfrmz4_caption)#",
					"icon": "reload-icon",
					"iconPosition": "only-icon",
					"size": "medium",
					"clicked": {
						"request": "crt.LoadDataRequest",
						"params": {
							"config": {
								"loadType": "reload"
							},
							"dataSourceName": "GridDetail_mnw7c0eDS"
						}
					}
				},
				"parentName": "FlexContainer_bbt34nn",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridDetailSettingsBtn_d32gqcj",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailSettingsBtn_d32gqcj_caption)#",
					"icon": "actions-button-icon",
					"iconPosition": "only-icon",
					"size": "medium",
					"clickMode": "menu",
					"menuItems": []
				},
				"parentName": "FlexContainer_bbt34nn",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GridDetailExportDataBtn_yd2hwbn",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(GridDetailExportDataBtn_yd2hwbn_caption)#",
					"icon": "export-button-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.ExportDataGridToExcelRequest",
						"params": {
							"viewName": "GridDetail_mnw7c0e"
						}
					}
				},
				"parentName": "GridDetailSettingsBtn_d32gqcj",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetailImportDataBtn_a45kyl5",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(GridDetailImportDataBtn_a45kyl5_caption)#",
					"icon": "import-button-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.ImportDataRequest",
						"params": {
							"entitySchemaName": "UsrYachtRental"
						}
					}
				},
				"parentName": "GridDetailSettingsBtn_d32gqcj",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridDetailSearchFilter_442otg3",
				"values": {
					"type": "crt.SearchFilter",
					"placeholder": "#ResourceString(GridDetailSearchFilter_442otg3_placeholder)#",
					"iconOnly": true,
					"_filterOptions": {
						"expose": [
							{
								"attribute": "GridDetailSearchFilter_442otg3_GridDetail_mnw7c0e",
								"converters": [
									{
										"converter": "crt.SearchFilterAttributeConverter",
										"args": [
											"GridDetail_mnw7c0e"
										]
									}
								]
							}
						],
						"from": [
							"GridDetailSearchFilter_442otg3_SearchValue",
							"GridDetailSearchFilter_442otg3_FilteredColumnsGroups"
						]
					}
				},
				"parentName": "FlexContainer_bbt34nn",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Button_mcb723b",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_mcb723b_caption)#",
					"color": "accent",
					"iconPosition": "only-text",
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "UsrAddYachtRentals",
							"processRunType": "ForTheSelectedPage",
							"saveAtProcessStart": true,
							"showNotification": true,
							"recordIdProcessParameterName": "YachtId"
						}
					},
					"clickMode": "default"
				},
				"parentName": "FlexContainer_bbt34nn",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "GridContainer_uiogw96",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_3qwttfq",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetail_mnw7c0e",
				"values": {
					"type": "crt.DataGrid",
					"layoutConfig": {
						"colSpan": 2,
						"column": 1,
						"row": 1,
						"rowSpan": 6
					},
					"features": {
						"rows": {
							"selection": {
								"enable": true,
								"multiple": true
							}
						},
						"editable": {
							"enable": true,
							"itemsCreation": false
						}
					},
					"items": "$GridDetail_mnw7c0e",
					"primaryColumnName": "GridDetail_mnw7c0eDS_Id",
					"columns": [
						{
							"id": "77d3be1a-d469-6b06-30d6-f59611f434a2",
							"code": "GridDetail_mnw7c0eDS_UsrRentalStart",
							"caption": "#ResourceString(GridDetail_mnw7c0eDS_UsrRentalStart)#",
							"dataValueType": 7
						},
						{
							"id": "7956aaea-9f32-1939-d509-49458bcc7651",
							"code": "GridDetail_mnw7c0eDS_UsrRentalEnd",
							"caption": "#ResourceString(GridDetail_mnw7c0eDS_UsrRentalEnd)#",
							"dataValueType": 7
						},
						{
							"id": "7b155a87-5306-60e0-6445-35224be45766",
							"code": "GridDetail_mnw7c0eDS_UsrCustomer",
							"caption": "#ResourceString(GridDetail_mnw7c0eDS_UsrCustomer)#",
							"dataValueType": 10
						},
						{
							"id": "456e4993-8d92-2632-ec79-7cef11635472",
							"code": "GridDetail_mnw7c0eDS_UsrManager",
							"caption": "#ResourceString(GridDetail_mnw7c0eDS_UsrManager)#",
							"dataValueType": 10
						},
						{
							"id": "69a08409-e6f2-ac01-3274-031bc519eb7d",
							"code": "GridDetail_mnw7c0eDS_UsrTotalPrice",
							"caption": "#ResourceString(GridDetail_mnw7c0eDS_UsrTotalPrice)#",
							"dataValueType": 31
						},
						{
							"id": "9135cbdf-1ae4-70a0-578a-64babd829c6e",
							"code": "GridDetail_mnw7c0eDS_UsrComment",
							"caption": "#ResourceString(GridDetail_mnw7c0eDS_UsrComment)#",
							"dataValueType": 27
						}
					],
					"placeholder": false
				},
				"parentName": "GridContainer_uiogw96",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes"
				],
				"values": {
					"UsrName": {
						"modelConfig": {
							"path": "PDS.UsrName"
						}
					},
					"PDS_UsrPrice_2czzfzx": {
						"modelConfig": {
							"path": "PDS.UsrPrice"
						},
						"validators": {
							"MySuperValidator": {
								"type": "usr.YTValidator",
								"params": {
									"settingCode": "UsrYatchMinAmt",
									"message": "#ResourceString(PriceCannotBeLess)#"
								}
							},
							"MaxPrice": {
								"type": "usr.MaxValueValidator",
								"params": {
									"maxValue": 100000,
									"message": "#ResourceString(PriceTooHigh)#"
								}
							}
						}
					},
					"PDS_UsrImage_jeptzmo": {
						"modelConfig": {
							"path": "PDS.UsrImage"
						}
					},
					"PDS_UsrLength_m9icwq4": {
						"modelConfig": {
							"path": "PDS.UsrLength"
						},
						"validators": {
							"MySuperValidator": {
								"type": "usr.YTValidator",
								"params": {
									"settingCode": "UsrYacthMinLength",
									"message": "#ResourceString(LengthCannotBeLess)#"
								}
							},
							"MaxLength": {
								"type": "usr.MaxValueValidator",
								"params": {
									"maxValue": 5000,
									"message": "#ResourceString(LengthTooHigh)#"
								}
							}
						}
					},
					"PDS_UsrCrewCount_uu5cfq5": {
						"modelConfig": {
							"path": "PDS.UsrCrewCount"
						}
					},
					"PDS_UsrCaptain_sypd6h2": {
						"modelConfig": {
							"path": "PDS.UsrCaptain"
						}
					},
					"PDS_UsrCaptain_sypd6h2_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrPassengerCount_5s44m2g": {
						"modelConfig": {
							"path": "PDS.UsrPassengerCount"
						}
					},
					"PDS_UsrComment_w5koei8": {
						"modelConfig": {
							"path": "PDS.UsrComment"
						},
						"validators": {
							"required": {
								"type": "crt.Required"
							}
						}
					},
					"PDS_UsrDriveType_p5x7l4r": {
						"modelConfig": {
							"path": "PDS.UsrDriveType"
						}
					},
					"PDS_UsrDriveType_p5x7l4r_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrStatus_0nkiqni": {
						"modelConfig": {
							"path": "PDS.UsrStatus"
						}
					},
					"PDS_UsrStatus_0nkiqni_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrManager_74k6iec": {
						"modelConfig": {
							"path": "PDS.UsrManager"
						}
					},
					"PDS_UsrManager_74k6iec_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"YatchStatus_ValueDetails": {
						"modelConfig": {
							"path": "PDS.UsrStatusDescription"
						}
					},
					"PDS_UsrYachtNumber_gplyzml": {
						"modelConfig": {
							"path": "PDS.UsrYachtNumber"
						}
					},
					"MultiSelect_kgnikkt_List_Items_Predefined_Filter": {
						"value": null
					},
					"PDS_UsrTicketPrice_rqqmfqz": {
						"modelConfig": {
							"path": "PDS.UsrTicketPrice"
						}
					},
					"undefined_List": {
						"isCollection": true,
						"modelConfig": {}
					},
					"PDS_UsrCaptainEmail_x11rhxj": {
						"modelConfig": {
							"path": "PDS.UsrCaptainEmail_x11rhxj"
						}
					},
					"GridDetail_mnw7c0e": {
						"isCollection": true,
						"modelConfig": {
							"path": "GridDetail_mnw7c0eDS",
							"filterAttributes": [
								{
									"name": "GridDetailSearchFilter_442otg3_GridDetail_mnw7c0e",
									"loadOnChange": true
								}
							]
						},
						"viewModelConfig": {
							"attributes": {
								"GridDetail_mnw7c0eDS_UsrRentalStart": {
									"modelConfig": {
										"path": "GridDetail_mnw7c0eDS.UsrRentalStart"
									}
								},
								"GridDetail_mnw7c0eDS_UsrRentalEnd": {
									"modelConfig": {
										"path": "GridDetail_mnw7c0eDS.UsrRentalEnd"
									}
								},
								"GridDetail_mnw7c0eDS_UsrCustomer": {
									"modelConfig": {
										"path": "GridDetail_mnw7c0eDS.UsrCustomer"
									}
								},
								"GridDetail_mnw7c0eDS_UsrManager": {
									"modelConfig": {
										"path": "GridDetail_mnw7c0eDS.UsrManager"
									}
								},
								"GridDetail_mnw7c0eDS_UsrTotalPrice": {
									"modelConfig": {
										"path": "GridDetail_mnw7c0eDS.UsrTotalPrice"
									}
								},
								"GridDetail_mnw7c0eDS_UsrComment": {
									"modelConfig": {
										"path": "GridDetail_mnw7c0eDS.UsrComment"
									}
								},
								"GridDetail_mnw7c0eDS_Id": {
									"modelConfig": {
										"path": "GridDetail_mnw7c0eDS.Id"
									}
								}
							}
						}
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Id",
					"modelConfig"
				],
				"values": {
					"path": "PDS.Id"
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [],
				"values": {
					"primaryDataSourceName": "PDS",
					"dependencies": {
						"GridDetail_mnw7c0eDS": [
							{
								"attributePath": "UsrYacht",
								"relationPath": "PDS.Id"
							}
						]
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"dataSources"
				],
				"values": {
					"PDS": {
						"type": "crt.EntityDataSource",
						"config": {
							"entitySchemaName": "UsrYacht",
							"attributes": {
								"UsrStatusDescription": {
									"path": "UsrStatus.Description",
									"type": "ForwardReference"
								},
								"UsrCaptainEmail_x11rhxj": {
									"path": "UsrCaptain.Email",
									"type": "ForwardReference"
								}
							}
						},
						"scope": "page"
					},
					"GridDetail_mnw7c0eDS": {
						"type": "crt.EntityDataSource",
						"scope": "viewElement",
						"config": {
							"entitySchemaName": "UsrYachtRental",
							"attributes": {
								"UsrRentalStart": {
									"path": "UsrRentalStart"
								},
								"UsrRentalEnd": {
									"path": "UsrRentalEnd"
								},
								"UsrCustomer": {
									"path": "UsrCustomer"
								},
								"UsrManager": {
									"path": "UsrManager"
								},
								"UsrTotalPrice": {
									"path": "UsrTotalPrice"
								},
								"UsrComment": {
									"path": "UsrComment"
								}
							}
						}
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[{
                request: "usr.PushButtonRequest",
                /* Implementation of the custom query handler. */
                handler: async (request, next) => {
                    console.log("Button works...");
                    Terrasoft.showInformation("My button was pressed.");
                    var price = await request.$context.PDS_UsrPrice_2czzfzx;
                    console.log("Price = " + price);
                    request.$context.PDS_UsrComment_w5koei8 = "comment from JS code!";
                    /* Call the next handler if it exists and return its result. */
                    return next?.handle(request);
                }
            },{
                request: "crt.HandleViewModelAttributeChangeRequest",
                /* The custom implementation of the system query handler. */
                handler: async (request, next) => {
                     if (request.attributeName === 'PDS_UsrPrice_2czzfzx' ||                 // if price changed
                       request.attributeName === 'PDS_UsrPassengerCount_5s44m2g' ) {         // or Passenger count changed
                        let price = await request.$context.PDS_UsrPrice_2czzfzx;
                        let passengers = await request.$context.PDS_UsrPassengerCount_5s44m2g;
                        let ticket_price = passengers > 0 ? price / passengers : 0;
                        request.$context.PDS_UsrTicketPrice_rqqmfqz = ticket_price;
                    }

					if (request.attributeName === 'PDS_UsrPrice_2czzfzx') {
                          let price = await request.$context.PDS_UsrPrice_2czzfzx;
                          let setting = await new sdk.SysSettingsService().getByCode("MinPriceToRequireYachtComment");
                          let minPrice = setting?.value ?? 0;
                          if (price > minPrice) {
                              request.$context.enableAttributeValidator('PDS_UsrComment_w5koei8', 'required');
                          } else {
                              request.$context.disableAttributeValidator('PDS_UsrComment_w5koei8', 'required');
                          }
                      }

                    /* Call the next handler if it exists and return its result. */
                    return next?.handle(request);
                }
            },{
                request: "usr.RunWebServiceRequest",
                /* Implementation of the custom query handler. */
                handler: async (request, next) => {
                    console.log("Run web service button works...");
                    
                    // get id from drive type lookup type object
                    var typeObject = await request.$context.PDS_UsrDriveType_p5x7l4r;
                    var driveTypeId = "";
                    if (typeObject) {
                        driveTypeId = typeObject.value;
                    }
                    /* Create an instance of the HTTP client from @creatio-devkit/common. */
                    const httpClientService = new sdk.HttpClientService();
                    /* Specify the URL to run web service method. */
                    const baseUrl = Terrasoft.utils.uri.getConfigurationWebServiceBaseUrl();
                    const transferName = "rest";
                    const serviceName = "YachtService";
                    const methodName = "GetMaxPriceByDriveTypeId";
                    const endpoint = Terrasoft.combinePath(baseUrl, transferName, serviceName, methodName);
                    
                    //const endpoint = "http://y-todosan-nb.tscrm.com:40003/0/rest/YachtService/GetMaxPriceByDriveTypeId";
                    /* Send a POST HTTP request. The HTTP client converts the response body from JSON to a JS object automatically. */
                    var params = {
                        driveTypeId: driveTypeId
                    };
                    const response = await httpClientService.post(endpoint, params);
                    
                    console.log("response max price = " + response.body.GetMaxPriceByDriveTypeIdResult);
                    
                    /* Call the next handler if it exists and return its result. */
                    return next?.handle(request);
                }
            }]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{
			"usr.YTValidator": {
                validator: function (config) {
                    return async function (control) {
                        let value = control.value;
                        let setting = await new sdk.SysSettingsService().getByCode(config.settingCode);
                        let minValue = setting.value;
                        let valueIsCorrect = value >= minValue;
                        var result;
                        if (valueIsCorrect) {
                            result = null;
                        } else {
                            result = {
                                "usr.YTValidator": {
                                    message: config.message
                                }
                            };
                        }
                        return result;
                    };
                },
                params: [
                    {
                        name: "settingCode"
                    },
                    {
                        name: "message"
                    }
                ],
                async: true
            },
			"usr.MaxValueValidator": {
                 validator: function (config) {
                     return function (control) {
                         let value = control.value;
                         if (value === null || value === undefined || value < config.maxValue) {
                                       return null;
                         }
                         return {
                             "usr.MaxValueValidator": {
                                 message: config.message
                             }
                         };
                     };
                 },
                 params: [
                     { name: "maxValue" },
                     { name: "message" }
                 ],
                 async: false
             }
		}/**SCHEMA_VALIDATORS*/
	};
});