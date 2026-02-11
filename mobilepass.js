import { httpUtil } from './httpUtil'
import { ErrorCodes, createResult, createCommonResult } from './resultUtil'

export const mobilepass = {
    getGooglePass,
    getApplePass,
    getAndroidWalletPass
}

async function getGooglePass({
    contact_id,
    organisation_id
}, { }) {
    try {
        let id = contact_id ? contact_id : httpUtil.getSession().sub;
        let orgId = organisation_id ? organisation_id : httpUtil.getSession().current_organisation_id;
        let response = await httpUtil.get({
            resourcePath: '/v2/google_pass/' + orgId + '/contacts/' + id,
            withAccessToken: true
        });
        return createCommonResult(response);
    } catch (e) {
        console.log('Exception getGooglePass: ', e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}

async function getApplePass({
    contact_id,
    organisation_id
}, { }) {
    try {
        let id = contact_id ? contact_id : httpUtil.getSession().sub;
        let orgId = organisation_id ? organisation_id : httpUtil.getSession().current_organisation_id;
        let response = await httpUtil.get({
            resourcePath: '/v2/apple_pass/' + orgId + '/contacts/' + id,
            withAccessToken: true
        });
        return createCommonResult(response);
    } catch (e) {
        console.log('Exception getApplePass: ', e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}

async function getAndroidWalletPass({
    contact_id,
    organisation_id
}, { }) {
    try {
        let id = contact_id ? contact_id : httpUtil.getSession().sub;
        let orgId = organisation_id ? organisation_id : httpUtil.getSession().current_organisation_id;
        let response = await httpUtil.get({
            resourcePath: '/v2/android_wallet_pass/' + orgId + '/contacts/' + id,
            withAccessToken: true
        });
        return createCommonResult(response);
    } catch (e) {
        console.log('Exception getAndroidWalletPass: ', e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}

