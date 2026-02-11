import { httpUtil } from './httpUtil'
import { ErrorCodes, createResult, createCommonResult } from './resultUtil'
import { getData } from '../../utils/common';
export const connectx = {
    getBuckets,
    simConfirmation,
    simActivation,
    simDownload,
    portIn
}

async function getBuckets(serial_number) {
    try {
        let id = httpUtil.getSession().sub;
        let response = await httpUtil.get({
            plugin: 'connectx',
            resourcePath: "/" + id + "/buckets?serial_number=" + serial_number,
            withAccessToken: true,
        });
        return createCommonResult(response);
    } catch (e) {
        console.log("Exception updateServices: ", e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}

async function simConfirmation(body = {}, serialNumber) {
    try {
        let id = httpUtil.getSession().sub;
        let response = await httpUtil.post({
            plugin: 'connectx',
            resourcePath: "/" + id + "/sim_confirmation/" + serialNumber,
            body: body,
            withAccessToken: true,
        });
        return createCommonResult(response);
    } catch (e) {
        console.log("Exception updateServices: ", e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}

async function simActivation(body = {}, serialNumber) {
    try {
        let id = httpUtil.getSession().sub;
        let response = await httpUtil.post({
            plugin: 'connectx',
            resourcePath: "/" + id + "/sim_activation/" + serialNumber,
            body: body,
            withAccessToken: true,
        });
        return createCommonResult(response);
    } catch (e) {
        console.log("Exception updateServices: ", e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}

async function simDownload(body = {}) {
    try {
        let id = httpUtil.getSession().sub;
        let response = await httpUtil.post({
            plugin: 'connectx',
            resourcePath: "/" + id + "/sim_download",
            body: body,
            withAccessToken: true,
        });
        return createCommonResult(response);
    } catch (e) {
        console.log("Exception updateServices: ", e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}

async function portIn(body) {
    try {
        let id = httpUtil.getSession().sub;
        let response = await httpUtil.post({
            plugin: 'connectx',
            resourcePath: "/" + id + "/port_in",
            body: body,
            withAccessToken: true,
        });
        return createCommonResult(response);
    } catch (e) {
        console.log("Exception updateServices: ", e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}