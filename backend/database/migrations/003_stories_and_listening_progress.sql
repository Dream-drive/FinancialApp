CREATE TABLE IF NOT EXISTS story_content (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    story_id CHAR(36) NOT NULL,
    paragraph TEXT NOT NULL,
    position INT UNSIGNED NOT NULL DEFAULT 0,
    CONSTRAINT fk_story_content_story
        FOREIGN KEY (story_id) REFERENCES stories(id) ON DELETE CASCADE,
    INDEX idx_story_content_position (story_id, position)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS story_progress (
    user_id BIGINT UNSIGNED NOT NULL,
    story_id CHAR(36) NOT NULL,
    last_position_seconds INT UNSIGNED NOT NULL DEFAULT 0,
    completed_at TIMESTAMP NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, story_id),
    CONSTRAINT fk_story_progress_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_story_progress_story
        FOREIGN KEY (story_id) REFERENCES stories(id) ON DELETE CASCADE,
    INDEX idx_story_progress_completed (user_id, completed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO stories (
    id, title, description, audio_path, duration_seconds, category, position
) VALUES
(
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
    'The Two Salaries',
    'Two people earn the same salary but make different choices about spending, saving and planning.',
    NULL,
    300,
    'Money Mindset',
    1
),
(
    'ffffffff-ffff-ffff-ffff-ffffffffffff',
    'The Borrowed Phone',
    'A story about borrowing, repayment promises and thinking through the total cost of credit.',
    NULL,
    240,
    'Borrowing',
    2
),
(
    '99999999-9999-9999-9999-999999999999',
    'Ama Starts Small',
    'Ama uses a simple plan to save toward the tools she needs to grow her small food business.',
    NULL,
    270,
    'Entrepreneurship',
    3
);

INSERT INTO story_content (story_id, paragraph, position) VALUES
(
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
    'Kojo and Esi both take home GH₵2,000 each month. They have similar responsibilities and live in the same neighbourhood.',
    1
),
(
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
    'Kojo spends first and tries to save whatever remains. An unexpected repair means there is nothing left to put aside.',
    2
),
(
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
    'Esi lists her essential costs, sets a small savings amount at the start of the month, and plans her other spending around what remains.',
    3
),
(
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
    'Their salaries are equal, but their habits lead to different outcomes. A plan does not remove every difficulty; it helps make choices visible before the money is spent.',
    4
),
(
    'ffffffff-ffff-ffff-ffff-ffffffffffff',
    'Yaw wants a new phone and is offered a loan with small weekly repayments. The weekly amount sounds manageable, so he agrees quickly.',
    1
),
(
    'ffffffff-ffff-ffff-ffff-ffffffffffff',
    'Before signing, Yaw writes down every repayment, any fees and the total amount he will return. He also checks whether the payments fit his budget.',
    2
),
(
    'ffffffff-ffff-ffff-ffff-ffffffffffff',
    'The full cost is higher than he expected. Yaw decides to compare other options and borrow only if the repayments remain affordable.',
    3
),
(
    '99999999-9999-9999-9999-999999999999',
    'Ama sells snacks near a busy transport stop. She wants a larger cooler, but buying one immediately would use all the money set aside for household needs.',
    1
),
(
    '99999999-9999-9999-9999-999999999999',
    'She estimates the extra sales the cooler could support, checks its cost and starts saving a fixed amount from each week’s profit.',
    2
),
(
    '99999999-9999-9999-9999-999999999999',
    'After tracking her progress, Ama buys the cooler without taking on an unaffordable repayment. She keeps a small reserve for the business too.',
    3
);
