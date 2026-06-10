import Account from "../model/account.model.js";

export const handleGetBalance = async (req, res) => {
  const userId = req.user.userId;

  try {
    const account = await Account.findOne({ userId });
    if (!account) {
      return res.status(404).json({ message: "Account not found" });
    }
    res.status(200).json({ balance: account.balance });
  } catch (error) {
    console.error("Error while fetching balance:", error);
    res
      .status(500)
      .json({ message: "Error fetching balance", error: error.message });
  }
};

export const handleTransferFunds = async (req, res) => {
  const session = await Account.startSession(); // Start a session for transaction

  session.startTransaction(); // Start the transaction
  const fromUserId = req.user.userId; // Get the sender's user ID from the authenticated token
  const { toUserId, amount } = req.body;

  // prevent self transfer
  if (fromUserId === toUserId) {
    await session.abortTransaction(); // Abort the transaction if self transfer is attempted
    return res.status(400).json({ message: "Cannot transfer to self" });
  }

  try {
    // Validate input
    if (!fromUserId || !toUserId || !amount || amount <= 0) {
      await session.abortTransaction(); // Abort the transaction if validation fails
      return res.status(400).json({ message: "Invalid transfer details" });
    }

    // Fetch accounts
    // .session(session) is used to ensure that the operations are part of the transaction
    const fromAccount = await Account.findOne({ userId: fromUserId }).session(
      session,
    );
    const toAccount = await Account.findOne({ userId: toUserId }).session(
      session,
    );

    if (!fromAccount || !toAccount) {
      await session.abortTransaction(); // Abort the transaction if accounts are not found
      return res
        .status(404)
        .json({ message: "One or both accounts not found" });
    }

    // Check for sufficient balance
    if (fromAccount.balance < amount) {
      await session.abortTransaction(); // Abort the transaction if insufficient balance
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // Perform transfer - not sufficient for production, should be done in a transaction
    // it will fail if there are concurrent transfers
    // solution is to use transactions => use session

    await Account.findByIdAndUpdate(
      fromAccount._id,
      {
        $inc: { balance: -amount },
      },
      { session },
    );
    // { session } is used to ensure that this update is part of the transaction
    await Account.findByIdAndUpdate(
      toAccount._id,
      {
        $inc: { balance: amount },
      },
      { session },
    );

    await session.commitTransaction(); // Commit the transaction

    // note - all code or transcation between startTransaction and commitTransaction
    // will be rolled back if there is an error or done in case of success
    res
      .status(200)
      .json({ message: "Transfer successful", amount, fromUserId, toUserId });
  } catch (error) {
    console.error("Error while transferring funds:", error);
    await session.abortTransaction(); // Abort the transaction in case of error
    res
      .status(500)
      .json({ message: "Error transferring funds", error: error.message });
  } finally {
    await session.endSession();
  }
  s;
};

// note
// { session } is used to ensure that this update is part of the transaction
// .session(session) is used to ensure that the operations are part of the transaction
