import baseConfig from './base/config/index';

let api: any = {}
let router: any = {
    routes: []
}
let routesTemp: any = []

api = Object.assign(api, baseConfig.api)
if (baseConfig.router && baseConfig.router.routes && baseConfig.router.routes.length > 0) {
    baseConfig.router.routes.map((item: any, index:any) => {
        routesTemp.push(item)
    })
}

router.routes = routesTemp;
export {
    api,
    router,
}
