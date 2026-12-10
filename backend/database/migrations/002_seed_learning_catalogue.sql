INSERT INTO learning_paths (
    id, title, subtitle, description, category, level,
    duration, icon, color, position
) VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'Understanding Money',
    'Build a strong foundation in personal finance',
    'Understand what money is, how it supports decisions, and how to manage income wisely.',
    'Money Basics',
    'Beginner',
    '20 min',
    'wallet-outline',
    '#e9f4e9',
    1
),
(
    '22222222-2222-2222-2222-222222222222',
    'Budgeting for Real Life',
    'Create a plan that works for your income',
    'Learn how to allocate income, control spending and prepare for unexpected costs.',
    'Budgeting',
    'Beginner',
    '35 min',
    'calculator-outline',
    '#e9efff',
    2
),
(
    '33333333-3333-3333-3333-333333333333',
    'Building a Savings Habit',
    'Turn small savings decisions into lasting habits',
    'Explore saving goals, emergency funds and practical ways to save consistently.',
    'Saving',
    'Intermediate',
    '30 min',
    'leaf-outline',
    '#fff3dc',
    3
);

INSERT INTO learning_path_outcomes (
    learning_path_id, outcome, position
) VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'Explain the basic functions of money',
    1
),
(
    '11111111-1111-1111-1111-111111111111',
    'Make a simple monthly income allocation',
    2
),
(
    '22222222-2222-2222-2222-222222222222',
    'Create a realistic monthly budget',
    1
),
(
    '22222222-2222-2222-2222-222222222222',
    'Identify spending priorities and trade-offs',
    2
),
(
    '33333333-3333-3333-3333-333333333333',
    'Set measurable savings goals',
    1
),
(
    '33333333-3333-3333-3333-333333333333',
    'Understand the purpose of an emergency fund',
    2
);

INSERT INTO lessons (
    id, learning_path_id, title, description, duration_minutes, position
) VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    '11111111-1111-1111-1111-111111111111',
    'Understanding Money',
    'Learn what money is and how your financial decisions affect its value.',
    5,
    1
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    '11111111-1111-1111-1111-111111111111',
    'Income and Spending',
    'Understand the relationship between earning, spending and saving.',
    7,
    2
),
(
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    '22222222-2222-2222-2222-222222222222',
    'Planning a Monthly Budget',
    'Divide income between needs, wants and future goals.',
    12,
    1
),
(
    'dddddddd-dddd-dddd-dddd-dddddddddddd',
    '33333333-3333-3333-3333-333333333333',
    'Starting a Savings Habit',
    'Use simple techniques to save consistently.',
    10,
    1
);

INSERT INTO lesson_objectives (
    lesson_id, objective, position
) VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Recognise three core functions of money',
    1
),
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Connect money decisions with personal goals',
    2
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'Distinguish needs from wants',
    1
),
(
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'Create a realistic spending plan',
    1
),
(
    'dddddddd-dddd-dddd-dddd-dddddddddddd',
    'Set a practical first savings goal',
    1
);

INSERT INTO lesson_content (
    lesson_id, paragraph, position
) VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Money is a tool that helps people exchange value, compare prices and store purchasing power for later.',
    1
),
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'The amount of money that enters your wallet matters, but the decisions you make with it matter too.',
    2
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'Income is the money available to you. A spending plan helps direct that income toward needs, goals and choices.',
    1
),
(
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'Start with take-home income, list essential costs, assign savings and leave room for realistic discretionary spending.',
    1
),
(
    'dddddddd-dddd-dddd-dddd-dddddddddddd',
    'Saving regularly is more sustainable than saving only when there is money left over.',
    1
);
