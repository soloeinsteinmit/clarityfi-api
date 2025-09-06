import { Router } from "express";

import {
  getAccountByIdController,
  updateAccountNameByIdController,
  deleteAccountController,
  tempDeleteAccountController,
  filterActiveAccountController,
  filterDeletedAccountController,
} from "../controllers/account.controller";
import { asyncHandler } from "../utils/asyncHandler";

const accountRouter = Router();

/**
 * @route GET /api/accounts/:accountId
 * @desc Get user account by id
 */
accountRouter.get("/:accountId", asyncHandler(getAccountByIdController));

/**
 * @route PATCH /api/accounts/:accountId
 * @desc update account name by id
 */
accountRouter.patch(
  "/:accountId",
  asyncHandler(updateAccountNameByIdController)
);

/**
 * @route DELETE /api/accounts/:accountId/temp_delete
 * @desc delete account by id
 */
accountRouter.patch(
  "/:accountId/temp_delete",
  asyncHandler(tempDeleteAccountController)
);

/**
 * @route DELETE /api/accounts/:accountId
 * @desc delete account by id
 */
accountRouter.delete("/:accountId", asyncHandler(deleteAccountController));

/**
 * @route GET /api/users/:userId/accounts?isActive=true
 * @desc filter users active account by id
 */
accountRouter.get(
  "users/:userId/accounts",
  asyncHandler(filterActiveAccountController)
);
/**
 * @route GET /api/users/:userId/accounts?isDeleted=true
 * @desc filter users deleted account by id
 */
accountRouter.get(
  "users/:userId/accounts",
  asyncHandler(filterDeletedAccountController)
);

export default accountRouter;
