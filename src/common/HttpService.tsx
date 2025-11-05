import axios from 'axios'
import React from 'react';
import moment from 'moment'
import qs from 'query-string';

axios.defaults.timeout = 30000

axios.interceptors.response.use((res) => {
    return res
}, err => {
})

export default class HttpService extends React.Component {
    static async post(url:any, params = {}, headers?: any) {
        return new Promise<any>((resolve, reject) => {
            HttpService.postSimpleness(url, params, headers).then(res => {
                resolve(res)
            }).catch(error => {
                reject(error)
            })
        })
    }

    static async postSimpleness(url:any, params:any, headers?: any) {
        return new Promise<any>((resolve, reject) => {
            HttpService.postBasics(url, params, headers).then(res => {
                resolve(res)
            }).catch(error => {
                reject(error)
            })
        })
    }


    static async postBasics(url: string, params: any, headers?: any) {
        let timestamp = moment().format('x')
        if (!headers) {
            headers = {
                'Content-Type': 'application/x-www-form-urlencoded',
                Accept: '*/*',
            }
            params = qs.stringify(params)
        }
        headers.timestamp = timestamp;
        return new Promise<any>((resolve, reject) => {
            axios.post(url, params, { headers })
                .then(response => {
                    resolve(response.data)
                })
                .catch(error => {
                    reject(error)
                })
        }).catch(error => Promise.reject(error))
    }

    static async get(url: string, params = {}) {
        return new Promise<any>((resolve, reject) => {
            HttpService.getSimpleness(url, params,).then(res => {
                resolve(res)
            }).catch(error => {
                reject(error)
            })
        })
    }

    static async getSimpleness(url: string, params:any) {
        if (!url) {
            return;
        }
        return new Promise<any>((resolve, reject) => {
            axios.get(url, params)
                .then(response => {
                    resolve(response.data)
                })
                .catch(error => {
                    reject(error)
                })
        }).catch(error => Promise.reject(error))
    }
}