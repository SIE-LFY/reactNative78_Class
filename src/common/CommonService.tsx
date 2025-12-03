import { Platform, } from 'react-native';
import i18next from 'i18next';
import AsyncStorage from "@react-native-async-storage/async-storage";
import HttpService from "./HttpService";
import NavigationService from './NavigationService';

/**
 * 跳转到百度百科
 * @param content 
 */
function goToBaiKe(content: any, subContent?:any) {
    HttpService.getSimpleness('https://baike.baidu.com/api/openapi/BaikeLemmaCardApi?scope=103&format=json&appid=379020&bk_length=1000&bk_key=' + content, {}).then(res => {
        if (res.wapUrl || res.url) {
            NavigationService.navigate('RNWebView', { uri: res.wapUrl || res.url, title: content, });
        } else if (subContent) {
            HttpService.getSimpleness('https://baike.baidu.com/api/openapi/BaikeLemmaCardApi?scope=103&format=json&appid=379020&bk_length=1000&bk_key=' + subContent, {}).then(subRes => {
                if (subRes.wapUrl || subRes.url) {
                    NavigationService.navigate('RNWebView', { uri: subRes.wapUrl || subRes.url, title: content, });
                }
            }).catch(error => {
            });
        }
    }).catch(error => {
    });
};

// add other navigation functions that you need and export them
export default {
    goToBaiKe
};
