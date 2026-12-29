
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
    "menuGroupLabel": "ProcessingTimeline",
    "screenDetails": [
      {
        "name": "processingtimeline",
        "key": "CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:processingTimeLine:AFVK:v1",
        "restrictedAccessProfile": [],
        "static": false
      }
    ],
    "items": []
  },
  {
    "menuGroupLabel": "MobileNumberInput",
    "screenDetails": [
      {
        "name": "mobilenumberinput",
        "key": "CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:MobileNumberInput:AFVK:v1",
        "restrictedAccessProfile": [],
        "static": false
      }
    ],
    "items": []
  },
  {
    "menuGroupLabel": "DocumentViewTracking",
    "screenDetails": [
      {
        "name": "documentviewtracking",
        "key": "CK:CT001:FNGK:AF:FNK:UF-UFW:CATK:TGW01:AFGK:TGW002:AFK:documentViewTracking:AFVK:v1",
        "restrictedAccessProfile": [],
        "static": false
      }
    ],
    "items": []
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