
import { MenuItem, ScreenDetail } from "@/app/interfaces/interfaces";

export const navData: MenuItem[] = [
  {
    "menuGroup": "admin",
    "menuGroupLabel": "Admin",
    "screenDetails": [
      {
        "name": "logs",
        "label": "Logs",
        "key": "Logs Screen",
        "restrictedAccessProfile": [],
        "static": true,
        "icon": "https://tfstests3.toruslowcode.com/torus/9.1/resources/icons/document-add-svgrepo-com.svg"
      },
      {
        "name": "user",
        "label": "User",
        "key": "User Screen",
        "restrictedAccessProfile": [],
        "static": true,
        "icon": "https://tfstests3.toruslowcode.com/torus/9.1/resources/icons/user-plus-svgrepo-com.svg"
      }
    ],
    "items": [],
    "icon": "https://tfstests3.toruslowcode.com/torus/9.1/resources/icons/admin-svgrepo-com.svg"
  },
  {
    "menuGroupLabel": "User Home Screen",
    "screenDetails": [
      {
        "name": "user home screen",
        "key": "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:Trs:AFGK:RF:AFK:Dashboard_For_User:AFVK:v1",
        "restrictedAccessProfile": [
          "Manager"
        ],
        "static": false,
        "icon": "/torus/9.1/resources/icons/garage-svgrepo-com.svg"
      }
    ],
    "items": [],
    "icon": "/torus/9.1/resources/icons/garage-svgrepo-com.svg"
  },
  {
    "menuGroupLabel": "Manager Home Screen",
    "screenDetails": [
      {
        "name": "manager home screen",
        "key": "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:Trs:AFGK:RF:AFK:Dashboard_For_Manager:AFVK:v1",
        "restrictedAccessProfile": [
          "Employee"
        ],
        "static": false,
        "icon": "/torus/9.1/resources/icons/home-4-svgrepo-com.svg"
      }
    ],
    "items": [],
    "icon": "/torus/9.1/resources/icons/home-4-svgrepo-com.svg"
  },
  {
    "menuGroupLabel": "User Daily Expense",
    "screenDetails": [
      {
        "name": "user daily expense",
        "key": "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:Trs:AFGK:RF:AFK:Daily_Expense_User_Table:AFVK:v1",
        "restrictedAccessProfile": [
          "Manager"
        ],
        "static": false,
        "icon": "/torus/9.1/resources/icons/clipboard-list-svgrepo-com.svg"
      }
    ],
    "items": [],
    "icon": "/torus/9.1/resources/icons/clipboard-list-svgrepo-com.svg"
  },
  {
    "menuGroupLabel": "User Offsite Expense",
    "screenDetails": [
      {
        "name": "user offsite expense",
        "key": "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:Trs:AFGK:RF:AFK:Offsite_Expense_User_Table:AFVK:v1",
        "restrictedAccessProfile": [
          "Manager"
        ],
        "static": false,
        "icon": "/torus/9.1/resources/icons/flight-plane-svgrepo-com.svg"
      }
    ],
    "items": [],
    "icon": "/torus/9.1/resources/icons/flight-plane-svgrepo-com.svg"
  },
  {
    "menuGroupLabel": "Manager Daily Expense",
    "screenDetails": [
      {
        "name": "manager daily expense",
        "key": "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:Trs:AFGK:RF:AFK:Daily_Expense_Manager_Table:AFVK:v1",
        "restrictedAccessProfile": [
          "Employee"
        ],
        "static": false,
        "icon": "/torus/9.1/resources/icons/clipboard-list-svgrepo-com.svg"
      }
    ],
    "items": [],
    "icon": "/torus/9.1/resources/icons/clipboard-list-svgrepo-com.svg"
  },
  {
    "menuGroupLabel": "Manager Offsite Expense",
    "screenDetails": [
      {
        "name": "manager offsite expense",
        "key": "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:Trs:AFGK:RF:AFK:Offsite_Expense_Manager_Table:AFVK:v1",
        "restrictedAccessProfile": [
          "Employee"
        ],
        "static": false,
        "icon": "/torus/9.1/resources/icons/flight-plane-svgrepo-com.svg"
      }
    ],
    "items": [],
    "icon": "/torus/9.1/resources/icons/flight-plane-svgrepo-com.svg"
  },
  {
    "menuGroupLabel": "Report",
    "screenDetails": [
      {
        "name": "report",
        "key": "CK:CT003:FNGK:AF:FNK:UF-UFW:CATK:Trs:AFGK:RF:AFK:Report:AFVK:v1",
        "restrictedAccessProfile": [],
        "static": false,
        "icon": "/torus/9.1/resources/icons/pallete-2-svgrepo-com.svg"
      }
    ],
    "items": [],
    "icon": "/torus/9.1/resources/icons/pallete-2-svgrepo-com.svg"
  }
]

export const findScreenByKey = (
    data: MenuItem[],
    searchKey: string
): ScreenDetail | undefined => {
    for (const menu of data) {
        // Check current level
        const matchedScreen = menu.screenDetails.find(
            (screen) => screen.key === searchKey
        );

        if (matchedScreen) {
            return matchedScreen;
        }

        // Check nested menu items
        if (menu.items?.length) {
            const result = findScreenByKey(menu.items, searchKey);

            if (result) {
                return result;
            }
        }
    }

    return undefined;
};

export const findScreenByname = (
    data: MenuItem[],
    searchname: string
): ScreenDetail | undefined => {
    for (const menu of data) {
        // Check current level
        const matchedScreen = menu.screenDetails.find(
            (screen) => screen.name === searchname
        );

        if (matchedScreen) {
            return matchedScreen;
        }

        // Check nested menu items
        if (menu.items?.length) {
            const result = findScreenByKey(menu.items, searchname);

            if (result) {
                return result;
            }
        }
    }

    return undefined;
};