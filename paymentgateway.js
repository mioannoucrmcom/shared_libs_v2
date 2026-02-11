import { httpUtil } from './httpUtil'
import { ErrorCodes, createResult, createCommonResult } from './resultUtil'

export const paymentgateway = {
    getClientToken,
}

async function getClientToken({
    integration_id
} = {}) {
    try {
        let id = httpUtil.getSession().sub;
        let response = await httpUtil.get({
            resourcePath: "/v2/contacts/" + id + "/client_token",
            queryParams: {
                integration_id,
            },
            withAccessToken: true,
        });
        return createCommonResult(response);
    } catch (e) {
        console.log("Exception getClientToken: ", e);
        return createResult(ErrorCodes.UNKNOWN, e);
    }
}
