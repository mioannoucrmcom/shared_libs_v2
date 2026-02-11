import { parseString, processors } from 'xml2js';

// var jccServer = 'https://test-apis.jccsecure.com/JCCLoyaltyService/JCCLoyaltyService?wsdl';
// var jccServer ='https://test-apis.crm.com/JCCLoyaltyService/JCCLoyaltyService?wsdl'   //uat
export const jccServer = 'https://apis.jccsecure.com/JCCLoyaltyService/JCCLoyaltyService?wsdl'; // live

export const httpJCCUtil = {
    post
};

function createPostOption(payload) {
    return {
        headers: {
            'Content-Type': 'text/xml',
            strictSSL: true,
            rejectUnauthorized: false,
        },
        body: payload,
        method: 'POST',
    };
}

export async function post(path, payload, urlEndPoint) {
    const options = createPostOption(payload);
    options.NODE_TLS_REJECT_UNAUTHORIZED = 0;

    let response;
    try {
        response = await fetch(urlEndPoint, options);
        console.log("response:", response);
    } catch (ex) {
        console.log("Exception fetch: ", ex);
        return { code: "NETWORK_ISSUE", data: {} };
    }

    let body;
    try {
        body = await response.text();
        console.log("response body:", body);
    } catch (ex) {
        console.log("Server unexpected issue. Got response always expecting a text but not able to parse it. ", ex);
        return { code: 'SERVER_UNEXPECTED_ISSUE', data: ex };
    }

    try {
        let bodyData = null;
        parseString(
            body,
            { tagNameProcessors: [processors.stripPrefix] },
            (err, result) => {
                if (err) throw err;
                bodyData = result;
            }
        );
        return { code: 'OK', data: bodyData };
    } catch (ex) {
        console.log('CLIENT UNEXPECTED ISSUE', ex);
        return { code: "CLIENT_UNEXPECTED_ISSUE", data: {} };
    }
}
