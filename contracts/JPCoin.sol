//SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract JPCoin is ERC20 {
    uint constant _initial_supply = 13 * (10**18);

    constructor() ERC20("JPCoin", "JPC") {
        _mint(msg.sender, _initial_supply);
    }
}