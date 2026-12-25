import proxy from "express-http-proxy";

export const proxyWithHeader = (serviceUrl: string) => {
    return proxy(serviceUrl, {
        proxyReqOptDecorator(proxyReqOpts, srcReq) {
            // `protect` stores the session user in res.locals.user
            const userId = srcReq.res?.locals.user?._id;

            if (userId) {
                proxyReqOpts.headers = { ...proxyReqOpts.headers, "x-user-id": String(userId) };
            }

            return proxyReqOpts;
        }
    }
    )
}