INSERT INTO quizzes (id, lesson_id, title, description, passing_score) VALUES
(
    'abababab-abab-4bab-8bab-ababababab01',
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'Budget Basics',
    'Check your understanding of income, essential costs and realistic budgeting.',
    60
),
(
    'abababab-abab-4bab-8bab-ababababab02',
    NULL,
    'Borrowing Wisely',
    'Practise comparing the full cost and affordability of borrowing.',
    60
);

INSERT INTO quiz_questions (id, quiz_id, question, explanation, position) VALUES
(
    'bbbbbbbb-0001-4000-8000-000000000001',
    'abababab-abab-4bab-8bab-ababababab01',
    'What should you identify first when making a monthly budget?',
    'Start with the income you can actually use, such as your take-home pay.',
    1
),
(
    'bbbbbbbb-0001-4000-8000-000000000002',
    'abababab-abab-4bab-8bab-ababababab01',
    'Which is an example of an essential expense?',
    'Essential expenses support important needs, such as housing and basic food.',
    2
),
(
    'bbbbbbbb-0001-4000-8000-000000000003',
    'abababab-abab-4bab-8bab-ababababab01',
    'Which approach can help make saving a regular habit?',
    'Choosing a realistic amount to set aside in advance makes saving part of the plan.',
    3
),
(
    'bbbbbbbb-0002-4000-8000-000000000001',
    'abababab-abab-4bab-8bab-ababababab02',
    'What should you compare before accepting a loan?',
    'The total repayment includes the amount borrowed, interest and applicable fees.',
    1
),
(
    'bbbbbbbb-0002-4000-8000-000000000002',
    'abababab-abab-4bab-8bab-ababababab02',
    'A repayment looks small each week. What is a useful next step?',
    'Adding up every repayment and fee shows the full cost of the loan.',
    2
),
(
    'bbbbbbbb-0002-4000-8000-000000000003',
    'abababab-abab-4bab-8bab-ababababab02',
    'When is borrowing more likely to fit your budget?',
    'A repayment should be affordable after essential costs and other commitments.',
    3
);

INSERT INTO quiz_options (id, question_id, option_text, is_correct, position) VALUES
('cbbbbbbb-0001-4000-8000-000000000001', 'bbbbbbbb-0001-4000-8000-000000000001', 'Your take-home income', TRUE, 1),
('cbbbbbbb-0001-4000-8000-000000000002', 'bbbbbbbb-0001-4000-8000-000000000001', 'The items you hope to buy', FALSE, 2),
('cbbbbbbb-0001-4000-8000-000000000003', 'bbbbbbbb-0001-4000-8000-000000000001', 'A loan you might take later', FALSE, 3),
('cbbbbbbb-0001-4000-8000-000000000004', 'bbbbbbbb-0001-4000-8000-000000000002', 'Monthly rent', TRUE, 1),
('cbbbbbbb-0001-4000-8000-000000000005', 'bbbbbbbb-0001-4000-8000-000000000002', 'A new entertainment subscription', FALSE, 2),
('cbbbbbbb-0001-4000-8000-000000000006', 'bbbbbbbb-0001-4000-8000-000000000002', 'A luxury accessory', FALSE, 3),
('cbbbbbbb-0001-4000-8000-000000000007', 'bbbbbbbb-0001-4000-8000-000000000003', 'Save only if money is left at month end', FALSE, 1),
('cbbbbbbb-0001-4000-8000-000000000008', 'bbbbbbbb-0001-4000-8000-000000000003', 'Set a realistic amount aside in your plan', TRUE, 2),
('cbbbbbbb-0001-4000-8000-000000000009', 'bbbbbbbb-0001-4000-8000-000000000003', 'Borrow money to meet every savings goal', FALSE, 3),
('cbbbbbb2-0002-4000-8000-000000000001', 'bbbbbbbb-0002-4000-8000-000000000001', 'The total repayment, interest and fees', TRUE, 1),
('cbbbbbb2-0002-4000-8000-000000000002', 'bbbbbbbb-0002-4000-8000-000000000001', 'Only the advertised weekly amount', FALSE, 2),
('cbbbbbb2-0002-4000-8000-000000000003', 'bbbbbbbb-0002-4000-8000-000000000001', 'The colour of the lender’s logo', FALSE, 3),
('cbbbbbb2-0002-4000-8000-000000000004', 'bbbbbbbb-0002-4000-8000-000000000002', 'Calculate the total of all repayments and fees', TRUE, 1),
('cbbbbbb2-0002-4000-8000-000000000005', 'bbbbbbbb-0002-4000-8000-000000000002', 'Ignore the repayment schedule', FALSE, 2),
('cbbbbbb2-0002-4000-8000-000000000006', 'bbbbbbbb-0002-4000-8000-000000000002', 'Compare only the first payment', FALSE, 3),
('cbbbbbb2-0002-4000-8000-000000000007', 'bbbbbbbb-0002-4000-8000-000000000003', 'After checking it fits alongside essential costs', TRUE, 1),
('cbbbbbb2-0002-4000-8000-000000000008', 'bbbbbbbb-0002-4000-8000-000000000003', 'When the weekly amount sounds small, without checking', FALSE, 2),
('cbbbbbb2-0002-4000-8000-000000000009', 'bbbbbbbb-0002-4000-8000-000000000003', 'When you expect a future loan to repay it', FALSE, 3);
