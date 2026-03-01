module one_race::car {
    use sui::object::{Self, UID};
    use sui::tx_context::{Self, TxContext};
    use sui::transfer;
    use std::string::{String};

    public struct Car has key, store {
        id: UID,
        name: String,
        brand: String,
        speed: u64,
        acceleration: u64,
        handling: u64,
        rarity: String,
        level: u64,
        experience: u64,
    }

    /// Admin capacity to mint cars
    public struct AdminCap has key { id: UID }

    fun init(ctx: &mut TxContext) {
        transfer::transfer(AdminCap {
            id: object::new(ctx)
        }, tx_context::sender(ctx))
    }

    public entry fun mint(
        _: &AdminCap,
        name: String,
        brand: String,
        speed: u64,
        acceleration: u64,
        handling: u64,
        rarity: String,
        recipient: address,
        ctx: &mut TxContext
    ) {
        let car = Car {
            id: object::new(ctx),
            name,
            brand,
            speed,
            acceleration,
            handling,
            rarity,
            level: 1,
            experience: 0,
        };
        transfer::public_transfer(car, recipient)
    }

    public entry fun upgrade_car(car: &mut Car, speed_boost: u64, acc_boost: u64, handling_boost: u64) {
        car.speed = car.speed + speed_boost;
        car.acceleration = car.acceleration + acc_boost;
        car.handling = car.handling + handling_boost;
        car.level = car.level + 1;
    }
}
