/**
 * @author lwlianghehe@gmail.com
 * @date 2024/11/22
 */

import {getModelAllApi} from "../../api/modelApi.ts";
import {useMenuStore} from "../store/menuStore.ts";
import {useModuleStore} from "../store/moduleStore.ts";
import {useServiceStore} from "../store/serviceStore.ts";

import {useUserInfoStore} from "../store/userInfoStore.ts"
import mitt from "mitt";
import {getUserDetail} from "../../api/loginApi.ts";
import MenuModel from "../../model/MenuModel.ts";
import {goModelWindow} from "../../util/routerUtils.ts";
import {
    getInstallModule,
    getModuleStartJS,
    getModuleStartJS_URL, getModuleStartVue, getModuleStartVue_URL, getModuleStartVue_URL_path,
    getPermissionModule
} from "../../api/moduleApi.ts";
import Module from "../../model/Module.ts";
import {loadScript, loadVueComponent} from "../../util/scriptUtils.ts";
import app from '../../main.ts'
import {render, h, createVNode} from 'vue';

type MittEvent = {
    changeModule: { module: string, click?: boolean }
    login: void,
    logout: void,
    loadUserInfo: void,
    loadMenu: void,
    loadModule: void,
    loadService: void,
    loadField: void,
    uploadFile: void,
    changeViewMode: { viewMode: string, params?: any }
}

const mittBus = mitt<MittEvent>();

/*
*
* 以下是全局加载默认数据事件
* */
const handleLoginEvent = () => {
    handleLoadModuleEvent();
    loadUserInfo();
}

const handleLogoutEvent = () => {
    useMenuStore().clearMenu();
}
mittBus.on('login', handleLoginEvent);
mittBus.on('logout', handleLogoutEvent);
mittBus.on('loadUserInfo', () => {
    loadUserInfo();
});

const loadUserInfo = () => {
    getUserDetail().then(data => {
        useUserInfoStore().setUserInfo(data)
    })
}

async function goFirstMenu(menus: MenuModel[]) {
    if (menus.length) {
        let menu = menus[0];
        if (menu.children && menu.children.length) {
            menu = menu.children[0]
            if (menu.children && menu.children.length) { // 菜单最多三层
                menu = menu.children[0]
            }
        }
        if (menu) {
            console.log("changeModule", menu)
            goModelWindow(menu.moduleId ? menu.moduleId.name : menu.action.serviceId.moduleId.name,
                menu.action.serviceId.name,
                {})
        }
    }
}

mittBus.on('changeModule', async (args) => {
    const menus = await useMenuStore().setModuleMenu(args.module as string);
    if (args.click) {
        goFirstMenu(menus)
    }
})


const handleLoadModuleEvent = async () => {
    const data: Module[] = await getPermissionModule();
    useModuleStore().setModuleStore(data);

    const installModules = await getInstallModule()
    for (const module of installModules) {
        const moduleNames: string[] = await getModuleStartJS(module.name);
        for (const str of moduleNames) { // js 文件内容
            loadScript(getModuleStartJS_URL(module.name, str), null)
        }
    }

    for (const module of installModules) {
        const moduleNames: any = await getModuleStartVue(module.name);
        for (const key in moduleNames) { // 
            loadVueComponent(getModuleStartVue_URL_path(module.name, moduleNames[key])).then(component => {
                if (component) {
                    console.log("component", key, component)
                    app.component(key, component)
                }
            })
        }
    }
}

mittBus.on('loadModule', handleLoadModuleEvent)

const handleLoadServiceEvent = () => {
    getModelAllApi("id,label,name,tableName,moduleId,nameField,keyField",
        "",
        "base.service").then(data => {
        useServiceStore().setServices(data);
    })
}

mittBus.on('loadService', handleLoadServiceEvent)

export const emitLogin = () => {
    mittBus.emit('login')
}

export const emitLogout = () => {
    mittBus.emit('logout')
}

export default mittBus;