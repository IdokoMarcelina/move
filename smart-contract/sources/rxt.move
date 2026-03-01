module one_race::rxt {
    use std::option;
    use sui::coin::{Self, TreasuryCap};
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};

    /// The OTW (One-Time Witness) for the RXT token
    public struct RXT has drop {}

    fun init(witness: RXT, ctx: &mut TxContext) {
        let (treasury_cap, metadata) = coin::create_currency<RXT>(
            witness,
            9,
            b"RXT",
            b"Race Token",
            b"Native currency for OneChain Racing",
            option::none(),
            ctx
        );
        transfer::public_freeze_object(metadata);
        transfer::public_share_object(treasury_cap);
    }

    public entry fun mint(
        treasury_cap: &mut TreasuryCap<RXT>,
        amount: u64,
        recipient: address,
        ctx: &mut TxContext
    ) {
        let coins = coin::mint(treasury_cap, amount, ctx);
        transfer::public_transfer(coins, recipient)
    }

    public entry fun burn(treasury_cap: &mut TreasuryCap<RXT>, coin: coin::Coin<RXT>) {
        coin::burn(treasury_cap, coin);
    }
}
