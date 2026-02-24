import { Logger } from "@nestjs/common";
import { AxiosError } from "axios";

export function logAxiosError(tag: string, logger: Logger, error: AxiosError) {
    if (error.response !== undefined) {
        logger.error(`${tag}: response error`, error.response);
    } else if (error.request !== undefined) {
        logger.error(`${tag}: no response received`, error.request);
    } else {
        logger.error(`${tag}: request setup error`, error.message);
    }
}
