// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract OrderVerification {

    struct OrderEvent {
        string status;
        uint256 timestamp;
    }

    mapping(string => OrderEvent[]) private orderHistory;

    event OrderStatusRecorded(
        string indexed orderId,
        string status,
        uint256 timestamp
    );

    function recordOrderStatus(
        string memory orderId,
        string memory status
    ) public {

        orderHistory[orderId].push(
            OrderEvent({
                status: status,
                timestamp: block.timestamp
            })
        );

        emit OrderStatusRecorded(
            orderId,
            status,
            block.timestamp
        );
    }

    function getOrderHistory(
        string memory orderId
    )
        public
        view
        returns (OrderEvent[] memory)
    {
        return orderHistory[orderId];
    }

    function verifyOrder(
        string memory orderId
    )
        public
        view
        returns (bool)
    {
        return orderHistory[orderId].length > 0;
    }
}