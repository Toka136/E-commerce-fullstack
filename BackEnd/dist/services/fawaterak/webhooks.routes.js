"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const webhooks_controller_1 = require("./webhooks.controller");
const router = (0, express_1.Router)();
router.post("/paid", webhooks_controller_1.fawaterakPaidWebhookController);
router.post("/failed", webhooks_controller_1.fawaterakFailedWebhookController);
exports.default = router;
//# sourceMappingURL=webhooks.routes.js.map