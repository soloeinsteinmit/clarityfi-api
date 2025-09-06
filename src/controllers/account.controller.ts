import { Request, Response } from "express";
import { ERROR_CODE, SUCCESS_CODE } from "../utils/constants";
import {
  accountSchema,
  createAccount,
  getAccountById,
  getAllUserAccounts,
  updateAccountNameById,
  deleteAccount,
  tempDeleteAccount,
  filterActiveAccount,
  filterDelectedAccount,
} from "../services/account.service";
import prisma from "../prisma/client";

/**
 * Controller: Handle POST /api/users/:userId/accounts
 * Send account info in JSON respose
 */
export async function createUserAccountController(req: Request, res: Response) {
  const parsedData = accountSchema.safeParse(req.body);

  if (!parsedData.success) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: parsedData.error,
      data: {},
    });
  }

  const { userId } = req.params;

  if (!userId) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: "User ID is required",
      data: null,
    });
  }
  const account = await createAccount(userId, parsedData.data);
  return res.status(SUCCESS_CODE).json(account);
}

/**
 * Controller: Handles GET /api/users/:userId/accounts
 * Sends list of all user account in JSON response
 */
export async function getAllUserAccountController(req: Request, res: Response) {
  const { userId } = req.params;
  if (!userId) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: "User ID is required",
      data: null,
    });
  }
  const accounts = await getAllUserAccounts(userId);
  return res.status(SUCCESS_CODE).json(accounts);
}

/**
 * Controller: Handles GET /api/accounts/:accountId
 * Sends account + user + transaction info in JSON response
 */
export async function getAccountByIdController(req: Request, res: Response) {
  const { accountId } = req.params;
  if (!accountId) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: "Account ID is required",
      data: null,
    });
  }
  const account = await getAccountById(accountId);
  return res.status(SUCCESS_CODE).json(account);
}

/**
 * Controller: Handles PATCH /api/accounts/:accountId
 * Updates account info
 */
export async function updateAccountNameByIdController(
  req: Request,
  res: Response
) {
  const { accountId } = req.params;
  if (!accountId) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: "Account ID not found",
      data: null,
    });
  }
  const accountName = req.body.name;
  const updatedAccount = await updateAccountNameById(accountId, accountName);
  return res.status(SUCCESS_CODE).json(updatedAccount);
}

/**
 * Controller: Handles DELETE /api/accounts/:accountId/temp_delete
 * Delete account info
 */
export async function tempDeleteAccountController(req: Request, res: Response) {
  const { accountId } = req.params;
  if (!accountId) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: "Account ID is required",
      data: null,
    });
  }
  const deletedAccount = await tempDeleteAccount(accountId);
  return res.status(SUCCESS_CODE).json(deletedAccount);
}
/**
 * Controller: Handles DELETE /api/accounts/:accountId
 * Delete account info
 */
export async function deleteAccountController(req: Request, res: Response) {
  const { accountId } = req.params;
  if (!accountId) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: "Account ID is required",
      data: null,
    });
  }
  const deletedAccount = await deleteAccount(accountId);
  return res.status(SUCCESS_CODE).json(deletedAccount);
}

/**
 * Controller: Handles GET /api/users/:userId/accounts?isActive=true
 * Retrieve all active account
 */
export async function filterActiveAccountController(
  req: Request,
  res: Response
) {
  const { userId } = req.params;
  const { isActive } = req.query;

  if (!userId) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: "User ID is required",
      data: null,
    });
  }
  const activeFilter =
    isActive !== undefined && isActive === "true" ? true : false;

  const activeAccounts = await filterActiveAccount(userId, activeFilter);
  return res.status(SUCCESS_CODE).json(activeAccounts);
}

/**
 * Controller: Handles GET /api/users/:userId/accounts?isActive=true
 * Retrieve all active account
 */
export async function filterDeletedAccountController(
  req: Request,
  res: Response
) {
  const { userId } = req.params;
  const { isDeleted } = req.query;

  if (!userId) {
    return res.status(ERROR_CODE).json({
      success: false,
      message: "User ID is required",
      data: null,
    });
  }
  const deletedFilter =
    isDeleted !== undefined && isDeleted === "true" ? true : false;

  const deletedAccounts = await filterDelectedAccount(userId, deletedFilter);
  return res.status(SUCCESS_CODE).json(deletedAccounts);
}
