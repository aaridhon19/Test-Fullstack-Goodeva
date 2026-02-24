import { checkStringIsAvailable } from "./helper.util";
import { Logger } from "@nestjs/common";
import * as util from "util";

/**
 * This class is useful when you want to inspect request body value
 * that already parsed by exposed `plainToInstance` Function
 */

export class InspectorUtil {
    private tag: string;
    private logger: Logger;

    constructor(tag?: string) {
        this.tag = checkStringIsAvailable(tag) ? tag! : InspectorUtil.name;
        this.logger = new Logger(this.tag);
    }

    inspectClass(value: object) {
        this.logger.verbose(
            `Inspecting ${(value as any).constructor?.name ?? "Object"} value`,
            util.inspect(value, { depth: null, colors: true })
        );
    }
}
