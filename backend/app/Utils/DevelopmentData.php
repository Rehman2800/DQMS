<?php

namespace App\Utils;
class DevelopmentData
{
    public static array $USERS = [
        [
            'first_name' => 'Rehman',
            'last_name' => 'Basharat',
            'email' => 'admin@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 1
        ],
        [
            'first_name' => 'Abdul',
            'last_name' => 'Moeez',
            'email' => 'manager01@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 1
        ],
        [
            'first_name' => 'Usman',
            'last_name' => 'Ali',
            'email' => 'manager02@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 1
        ],
        [
            'first_name' => 'Kashif',
            'last_name' => 'Ali',
            'email' => 'agent01@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 1
        ],
        [
            'first_name' => 'Salman',
            'last_name' => 'Asif',
            'email' => 'agent02@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 1
        ],
        [
            'first_name' => 'Yasir',
            'last_name' => 'Nawaz',
            'email' => 'agent03@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 1
        ],
        [
            'first_name' => 'Arif',
            'last_name' => 'Javed',
            'email' => 'agent04@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 1
        ],
        [
            'first_name' => 'Waqar',
            'last_name' => 'Amjad',
            'email' => 'user01@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 0
        ],
        [
            'first_name' => 'Sajid',
            'last_name' => 'Khan',
            'email' => 'user02@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 0
        ],
        [
            'first_name' => 'Atif',
            'last_name' => 'Nawaz',
            'email' => 'user03@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 0
        ],
        [
            'first_name' => 'Haris',
            'last_name' => 'Kashif',
            'email' => 'user04@gmail.com',
            'password' => 'Abc123@',
            'gender' => 'male',
            'date_of_birth' => '1990-01-01',
            'phone_number' => '+92 300123456789',
            'location' => 'Lahore',
            'address' => 'Street#3',
            'is_employee' => 0
        ],
    ];

    public static array $EMPLOYEES = [
        [
            "role" => "admin",
            "user_id" => 1,
        ],
        [
            "role" => "manager",
            "user_id" => 2,
            "branch_id" => 1,
        ],
        [
            "role" => "manager",
            "user_id" => 3,
            "branch_id" => 2,
        ],
        [
            "role" => "service_agent",
            "user_id" => 4,
            // "branch_id" => 1,
            // "counter_id" => 1,
        ],
        [
            "role" => "service_agent",
            "user_id" => 5,
            // "branch_id" => 1,
            // "counter_id" => 2,
        ],
        [
            "role" => "service_agent",
            "user_id" => 6,
            "branch_id" => 2,
            "counter_id" => 3,
        ],
        [
            "role" => "service_agent",
            "user_id" => 7,
            "branch_id" => 2,
            "counter_id" => 4,
        ],
    ];


    public static array $BRANCHES = [
        [
            "code" => "B-100",
            "name" => "Defence Branch",
            "email" => "defence@mcb.org.pk",
            "latitude" => 32.09,
            "longitude" => 32.09,
            "city" => 'lahore',
            "address" => "phase 4",
            "phone_number" => 1234567,
            "opening_time" => "9:0:0",
            "closing_time" => "5:0:0",
        ],
        [
            "code" => "B-101",
            "name" => "Clifton Branch",
            "email" => "clifton@mcb.org.pk",
            "latitude" => 32.09,
            "longitude" => 32.09,
            "city" => 'karachi',
            "address" => "phase 4",
            "phone_number" => 1234567,
            "all_time_active" => true,
        ],
    ];

    public static array $SERVICES = [
        [
            "code" => "Sr-100",
            "name" => "Cash Deposit",
            "Description" => "The Cash Deposit Service allows customers to securely deposit cash into their bank accounts."
        ],
        [
            "code" => "Sr-101",
            "name" => "Cash Withdraw",
            "Description" => "The Cash Withdraw Service enables customers to securely withdraw cash from their bank accounts at their convenience."
        ],
        // [
        //     "code" => "Sr-102",
        //     "name" => "Currency Exchange",
        //     "Description" => "The Currency Exchange Service allows customers to safely convert one currency to another at competitive rates."
        // ],
        // [
        //     "code" => "Sr-103",
        //     "name" => "Utility Bills",
        //     "Description" => "The Utility Bills Service helps customers conveniently pay their utility bills, such as electricity, water, and gas, directly from their accounts."
        // ],
        // [
        //     "code" => "Sr-104",
        //     "name" => "Remittance",
        //     "Description" => "The Remittance Service enables customers to securely send money to friends or family, both locally and internationally."
        // ],
    ];

    public static array $COUNTERS = [
        [
            "number" => 1,
            "branch_id" => 1,
            "location" => "Main Hall",
        ],
        [
            "number" => 2,
            "branch_id" => 1,
            "location" => "Main Hall",
        ],
        [
            "number" => 1,
            "branch_id" => 2,
            "location" => "Main Hall",
        ],
        [
            "number" => 2,
            "branch_id" => 2,
            "location" => "Main Hall",
        ],
    ];

    // public static array $TOKENS = [
    //     [
    //         'number' => 1,
    //         'status' => 'waiting',
    //         'user_id' => 8,
    //         'service_id' => 1,
    //         'counter_id' => 1,
    //         'branch_id' => 1,

    //     ],
    //     [
    //         'number' => 2,
    //         'status' => 'waiting',
    //         'user_id' => 9,
    //         'service_id' => 2,
    //         'counter_id' => 1,
    //         'branch_id' => 1,

    //     ],
    //     [
    //         'number' => 3,
    //         'status' => 'waiting',
    //         'user_id' => 10,
    //         'service_id' => 1,
    //         'counter_id' => 1,
    //         'branch_id' => 1,
    //     ],

    //     [
    //         'number' => 4,
    //         'status' => 'waiting',
    //         'user_id' => 11,
    //         'service_id' => 1,
    //         'counter_id' => 1,
    //         'branch_id' => 1,
    //     ]
    // ];

    public static array $BRANCH_SERVICE = [
        [
            "branch_id" => 1,
            "service_id" => 1,
            "status" => 'active',
            "avg_wait_time" => 10
        ],
        [
            "branch_id" => 1,
            "service_id" => 2,
            "status" => 'active',
            "avg_wait_time" => 10
        ],
        // [
        //     "branch_id" => 1,
        //     "service_id" => 3,
        //     "status" => 'active',
        //     "avg_wait_time" => 10
        // ],
        // [
        //     "branch_id" => 1,
        //     "service_id" => 4,
        //     "status" => 'active',
        //     "avg_wait_time" => 10
        // ],
        [
            "branch_id" => 2,
            "service_id" => 1,
            "status" => 'active',
            "avg_wait_time" => 10
        ],
        // [
        //     "branch_id" => 2,
        //     "service_id" => 3,
        //     "status" => 'active',
        //     "avg_wait_time" => 10
        // ],
        // [
        //     "branch_id" => 2,
        //     "service_id" => 5,
        //     "status" => 'active',
        //     "avg_wait_time" => 10
        // ],
    ];

    public static array $COUNTER_SERVICE = [
        [
            "service_id" => 1,
            "counter_id" => 1,
            "service_status" => "active",
            'est_wait_time' => '10'
        ],
        [
            "service_id" => 2,
            "counter_id" => 1,
            "service_status" => "active",
            'est_wait_time' => '10'
        ],
        // [
        //     "service_id" => 3,
        //     "counter_id" => 2,
        //     "service_status" => "active",
        //     'est_wait_time' => '10'
        // ],
        [
            "service_id" => 2,
            "counter_id" => 2,
            "service_status" => "active",
            'est_wait_time' => '10'
        ],
        // [
        //     "service_id" => 4,
        //     "counter_id" => 3,
        //     "service_status" => "active",
        //     'est_wait_time' => '10'
        // ],
        // [
        //     "service_id" => 5,
        //     "counter_id" => 4,
        //     "service_status" => "active",
        //     'est_wait_time' => '10'
        // ],
    ];
}
