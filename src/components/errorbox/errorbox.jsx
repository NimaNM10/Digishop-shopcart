import React from "react";

export default function errorbox(msg) {
  return <div className="homeCardCon bg-danger text-white p-3 ">{msg.msg}</div>;
}
