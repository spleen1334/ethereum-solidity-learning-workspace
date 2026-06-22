# CONTRACT FLOW

1. Start: The process begins.

2. Create Campaign: A user creates a new campaign by calling the Campaign function. This sets the manager to the creator and the minimumContribution to minimum.

3. Contribute: A user contributes to the campaign by calling the contribute function. If the contribution (msg.value) is greater than the minimumContribution, the user (msg.sender) is added to the approvers and the approversCount is incremented.

4. Create Request: The manager creates a spending request by calling the createRequest function. This creates a new Request and adds it to the requests array.

5. Approve Request: Approvers can approve a spending request. This is not shown in the provided code, but typically there would be a function for this. When a request is approved, the approvalCount for that request is incremented and the approver is added to the approvals mapping of the request.

6. Finalize Request: The manager can finalize a request once it has enough approvals. This is also not shown in the provided code, but typically there would be a function for this. When a request is finalized, the complete field of the request is set to true and the value of the request is sent to the recipient.

7. End: The process ends.
