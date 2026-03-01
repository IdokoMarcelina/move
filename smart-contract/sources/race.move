module one_race::race {
    use sui::object::{Self, UID};
    use sui::tx_context::{Self, TxContext};
    use sui::transfer;
    use sui::coin::{Self, TreasuryCap};
    use one_race::rxt::RXT;
    use sui::event;

    public struct RaceRegistry has key {
        id: UID,
        total_races: u64,
    }

    public struct RaceResult has copy, drop {
        winner: address,
        distance: u64,
        reward: u64,
    }

    fun init(ctx: &mut TxContext) {
        transfer::share_object(RaceRegistry {
            id: object::new(ctx),
            total_races: 0,
        });
    }

    public entry fun complete_race(
        registry: &mut RaceRegistry,
        winner: address,
        distance: u64,
        reward_amount: u64,
        treasury_cap: &mut TreasuryCap<RXT>,
        ctx: &mut TxContext
    ) {
        registry.total_races = registry.total_races + 1;
        
        // Reward the winner by minting RXT tokens
        let reward_coin = coin::mint(treasury_cap, reward_amount, ctx);
        transfer::public_transfer(reward_coin, winner);

        event::emit(RaceResult {
            winner,
            distance,
            reward: reward_amount,
        });
    }
}
