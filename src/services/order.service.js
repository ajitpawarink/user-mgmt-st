const { emitEvent } = require("../websocket/socket");

const changeOrderStatus = (orderId, status) => {
  const payload = { orderId, status };
  emitEvent("order.status.changed", payload);
  return payload;
};

module.exports = { changeOrderStatus };
