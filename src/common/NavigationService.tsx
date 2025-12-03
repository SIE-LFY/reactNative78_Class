let _navigator: any;
/**
 * init navigatorRef
 * @param navigatorRef
 */
function setTopLevelNavigator(navigatorRef: any) {
    _navigator = navigatorRef;
}
/**
 * get Navigator
 * @returns
 */
function getNavigator() {
    return _navigator
}
/**
 * go to another screen, figures out the action it needs to take to do it
 * @param name
 * @param params
 */
function navigate(name: any, params?: any) {
    if (_navigator.isReady()) {
        _navigator.navigate(name, params);
    }
}
/**
 * go to another screen, figures out the action it needs to take to do it
 * @param name
 * @param params
 */
function push(name: any, params?: any) {
    if (_navigator.isReady()) {
        _navigator.push(name, params);
    }
}
/**
 * The popToTop method lets us go back to the top screen in the navigator
 */
function popToTop() {
    if (_navigator.isReady()) {
        _navigator.popToTop();
    }
}
/**
 * The goBack method lets us go back to the previous screen in the navigator.
 */
function goBack() {
    if (_navigator.canGoBack()) {
        _navigator.goBack();
    }
}
/**
 * The setParams method lets us update the params (route.params) of the current screen.
 * setParams works like React's setState - it shallow merges the provided params object with the current params.
 */
function setParams(params: any) {
    if (_navigator.isReady()) {
        _navigator.setParams(params)
    }
}

function replace(name: any, params?: any) {
    if (_navigator.isReady()) {
        _navigator.replace();
    }
}

function reset(index: number, name: any, params?: any) {
    if (_navigator.isReady()) {
        _navigator.reset({
            index,
            routes: [
                {
                    name,
                    params,
                },
            ],
        })
    }
}


// add other navigation functions that you need and export them

export default {
    navigate,
    goBack,
    setParams,
    setTopLevelNavigator,
    getNavigator,
    push,
    popToTop,
    replace,
    reset,
};
