
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  ink: '#10251f',
  muted: '#64756e',
  green: '#176b4b',
  darkGreen: '#0d4935',
  lime: '#c8ef83',
  cream: '#f7f8f2',
  white: '#ffffff',
  line: '#e3e9e2',
  gold: '#f1c66d',
};

type Level = 'Beginner' | 'Intermediate' | 'Advanced';

type Lesson = {
  id: string;
  title: string;
  duration: number;
  description: string;
  objectives: string[];
  content: string[];
};

type LearningPath = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: Level;
  duration: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  outcomes: string[];
  lessons: Lesson[];
};

const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'money-basics',
    title: 'Personal Finance Fundamentals',
    subtitle: 'Understand how money works',
    description:
      'Build a strong foundation in personal finance. Understand income, expenses, needs, wants and the everyday decisions that shape your financial life.',
    category: 'Money Basics',
    level: 'Beginner',
    duration: '2 hours',
    icon: 'wallet-outline',
    color: '#e9f4e9',
    outcomes: [
      'Explain the meaning and functions of money.',
      'Distinguish between needs and wants.',
      'Understand income and expenditure.',
      'Recognise the importance of financial discipline.',
    ],
    lessons: [
      {
        id: 'money-meaning',
        title: 'Understanding Money',
        duration: 12,
        description: 'Learn what money is and why it matters.',
        objectives: [
          'Explain what money means.',
          'Identify the main functions of money.',
          'Understand why money management matters.',
        ],
        content: [
          'Money is something people use to pay for goods and services. It allows people to exchange value without having to exchange goods directly.',
          'Money performs important functions. It is used as a medium of exchange, a measure of value and a store of value.',
          'However, having money is not the same as knowing how to manage it. Financial knowledge helps people make better decisions about earning, spending, saving and using money.',
          'For example, two people may earn the same income but achieve different financial results because of the decisions they make with their money.',
          'Key takeaway: Financial success involves more than earning money. You must also learn how to manage and use it wisely.',
        ],
      },
      {
        id: 'needs-wants',
        title: 'Needs and Wants',
        duration: 10,
        description: 'Learn to prioritise essential expenses.',
        objectives: [
          'Differentiate needs from wants.',
          'Identify essential expenses.',
          'Make better spending choices.',
        ],
        content: [
          'A need is something important for everyday living, such as food, shelter, basic clothing and essential healthcare.',
          'A want is something a person would like to have but can live without. Examples include expensive entertainment, luxury items and unnecessary upgrades.',
          'Understanding the difference helps you make better spending decisions, especially when your income is limited.',
          'Before spending, ask yourself: Do I really need this? Can I afford it? Will buying it affect another important responsibility?',
          'Key takeaway: Prioritise your needs before spending money on wants.',
        ],
      },
      {
        id: 'income-expenses',
        title: 'Understanding Income and Expenses',
        duration: 15,
        description: 'Understand money coming in and going out.',
        objectives: [
          'Define income and expenses.',
          'Identify different sources of income.',
          'Recognise common expenses.',
        ],
        content: [
          'Income is money received from work, business, investments or other legitimate sources.',
          'Expenses are the costs of meeting personal or household needs. Examples include food, transport, rent, utilities and education.',
          'Knowing how much money comes in and how much goes out is an important step towards financial control.',
          'A simple record of income and expenses can help you identify unnecessary spending and plan more effectively.',
          'Key takeaway: You cannot manage your money properly if you do not understand where it comes from and where it goes.',
        ],
      },
    ],
  },
  {
    id: 'budgeting',
    title: 'Budgeting and Money Planning',
    subtitle: 'Give every cedi a purpose',
    description:
      'Learn how to prepare a realistic budget, control spending, plan for financial responsibilities and make informed decisions with your income.',
    category: 'Budgeting',
    level: 'Beginner',
    duration: '2.5 hours',
    icon: 'calculator-outline',
    color: '#e9efff',
    outcomes: [
      'Explain the purpose of a personal budget.',
      'Prepare a simple monthly budget.',
      'Identify and control unnecessary spending.',
      'Review a budget and make adjustments.',
    ],
    lessons: [
      {
        id: 'budget-meaning',
        title: 'Introduction to Budgeting',
        duration: 15,
        description: 'Understand what a budget is and why it matters.',
        objectives: [
          'Define a budget.',
          'Explain the benefits of budgeting.',
          'Identify the main parts of a budget.',
        ],
        content: [
          'A budget is a financial plan that shows how you expect to receive and spend money over a particular period.',
          'A budget helps you plan before spending. It allows you to consider important expenses, savings goals and other financial responsibilities.',
          'A simple personal budget includes expected income, essential expenses, savings, debt repayments and other spending.',
          'For example, someone who earns GH₵2,000 monthly can prepare a budget that allocates money to food, transport, bills, savings and other responsibilities.',
          'Key takeaway: A budget gives your money direction. It helps you make decisions before the money is spent.',
        ],
      },
      {
        id: 'budget-preparation',
        title: 'Preparing a Monthly Budget',
        duration: 20,
        description: 'Create a practical monthly spending plan.',
        objectives: [
          'Calculate total monthly income.',
          'List expected expenses.',
          'Allocate money to financial priorities.',
        ],
        content: [
          'Start by identifying all the income you expect to receive during the month.',
          'Next, list your expected expenses. Separate essential expenses from non-essential spending.',
          'Set aside a realistic amount for savings and include any debt repayments or other financial obligations.',
          'Compare your planned expenses with your available income. Your budget should not depend on money you do not have.',
          'Key takeaway: A useful budget must be realistic, complete and based on your actual financial situation.',
        ],
      },
      {
        id: 'spending-control',
        title: 'Managing Your Spending',
        duration: 15,
        description: 'Develop better spending habits.',
        objectives: [
          'Recognise unnecessary spending.',
          'Monitor spending habits.',
          'Make responsible spending decisions.',
        ],
        content: [
          'Managing spending means making sure your money is used according to your priorities.',
          'Small expenses can become significant when they happen frequently. Recording your spending helps you understand these patterns.',
          'Before making a purchase, compare the cost with your budget and other responsibilities.',
          'Review your spending regularly and adjust your habits when necessary.',
          'Key takeaway: Financial discipline is not simply about spending less. It is about spending intentionally.',
        ],
      },
    ],
  },
  {
    id: 'saving',
    title: 'Saving and Financial Security',
    subtitle: 'Build a stronger financial future',
    description:
      'Develop consistent saving habits, set meaningful financial goals and learn how emergency savings can protect you from unexpected expenses.',
    category: 'Saving',
    level: 'Beginner',
    duration: '2 hours',
    icon: 'trending-up-outline',
    color: '#fff3dc',
    outcomes: [
      'Explain why saving is important.',
      'Set realistic savings goals.',
      'Develop a regular saving habit.',
      'Understand emergency savings.',
    ],
    lessons: [
      {
        id: 'saving-importance',
        title: 'Why Saving Matters',
        duration: 12,
        description: 'Understand the importance of saving money.',
        objectives: [
          'Explain the meaning of saving.',
          'Identify reasons for saving.',
          'Understand the value of consistency.',
        ],
        content: [
          'Saving means setting aside part of your income instead of spending all of it immediately.',
          'People save for different reasons. These may include education, business opportunities, emergencies, major purchases and future plans.',
          'Saving does not always require a large amount. A small amount saved consistently can help build a useful financial habit.',
          'The important thing is to set a realistic target and remain disciplined.',
          'Key takeaway: Saving is a habit that helps you prepare for future needs and opportunities.',
        ],
      },
      {
        id: 'saving-goals',
        title: 'Setting Savings Goals',
        duration: 15,
        description: 'Create clear and achievable savings targets.',
        objectives: [
          'Identify financial goals.',
          'Set a target amount and deadline.',
          'Create a saving plan.',
        ],
        content: [
          'A savings goal gives you a clear reason to save. It identifies what you want to achieve and how much money you need.',
          'A useful goal should be specific and realistic. For example, you may decide to save GH₵600 over six months.',
          'You can divide the target into smaller amounts. In this example, saving GH₵100 each month would help you reach the goal.',
          'Review your progress regularly and adjust your plan when your circumstances change.',
          'Key takeaway: Clear savings goals make it easier to stay focused and measure progress.',
        ],
      },
      {
        id: 'emergency-fund',
        title: 'Building an Emergency Fund',
        duration: 18,
        description: 'Prepare for unexpected financial situations.',
        objectives: [
          'Explain an emergency fund.',
          'Identify unexpected expenses.',
          'Plan how to build an emergency reserve.',
        ],
        content: [
          'An emergency fund is money kept aside for unexpected but necessary expenses.',
          'Examples may include urgent medical expenses, essential repairs or an unexpected interruption to income.',
          'Without emergency savings, people may have to borrow money or use funds meant for other important responsibilities.',
          'Start with an amount you can manage and build the reserve gradually. Keep emergency money accessible and separate from ordinary spending where practical.',
          'Key takeaway: An emergency fund can provide financial support when unexpected needs arise.',
        ],
      },
    ],
  },
  {
    id: 'borrowing',
    title: 'Borrowing and Debt Management',
    subtitle: 'Borrow with knowledge and discipline',
    description:
      'Understand loans, interest, repayment responsibilities and the importance of assessing borrowing decisions before taking on debt.',
    category: 'Borrowing',
    level: 'Intermediate',
    duration: '3 hours',
    icon: 'hand-left-outline',
    color: '#f5eafa',
    outcomes: [
      'Explain the meaning of borrowing.',
      'Understand interest and loan costs.',
      'Assess repayment responsibilities.',
      'Recognise responsible borrowing practices.',
    ],
    lessons: [
      {
        id: 'borrowing-basics',
        title: 'Understanding Borrowing',
        duration: 15,
        description: 'Learn what borrowing means and when it is used.',
        objectives: [
          'Define borrowing.',
          'Identify common reasons for borrowing.',
          'Understand the responsibility of repayment.',
        ],
        content: [
          'Borrowing means receiving money or resources from another person or institution with an agreement to repay them.',
          'People may borrow to meet urgent needs, pay for education or finance a business activity.',
          'Borrowing creates a responsibility. The borrower must understand the amount received, the repayment terms and any additional charges.',
          'Access to a loan does not automatically mean that taking the loan is a good decision.',
          'Key takeaway: Before borrowing, understand the purpose of the loan and how you will repay it.',
        ],
      },
      {
        id: 'interest-loans',
        title: 'Understanding Interest and Loan Costs',
        duration: 20,
        description: 'Understand the cost of borrowing.',
        objectives: [
          'Explain interest.',
          'Identify additional borrowing costs.',
          'Understand the total repayment amount.',
        ],
        content: [
          'Interest is the cost paid for using borrowed money. It is commonly expressed as a percentage of the amount borrowed.',
          'Some loans may also include fees and other charges. These can increase the total amount a borrower must repay.',
          'Before accepting a loan, review the interest rate, repayment period, instalment amount and all applicable charges.',
          'Compare the total repayment amount with what you can realistically afford.',
          'Key takeaway: Do not look only at the amount offered to you. Understand the full cost of the loan.',
        ],
      },
      {
        id: 'repayment-planning',
        title: 'Planning Loan Repayments',
        duration: 18,
        description: 'Prepare for loan repayments responsibly.',
        objectives: [
          'Understand repayment schedules.',
          'Assess available income.',
          'Plan for repayment obligations.',
        ],
        content: [
          'A repayment plan shows when and how a borrower must repay a loan.',
          'Before borrowing, compare the expected repayments with your income and existing expenses.',
          'Consider whether you can continue making repayments if your income changes or an unexpected expense occurs.',
          'Never assume that future income will automatically solve a repayment problem.',
          'Key takeaway: Responsible borrowing begins with a realistic repayment plan.',
        ],
      },
    ],
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship and Business Finance',
    subtitle: 'Turn ideas into responsible businesses',
    description:
      'Explore business opportunities, customers, pricing, costs, profit, working capital and the financial decisions involved in running a small business.',
    category: 'Business',
    level: 'Intermediate',
    duration: '4 hours',
    icon: 'rocket-outline',
    color: '#e8f3f3',
    outcomes: [
      'Identify and assess business ideas.',
      'Understand customers and markets.',
      'Calculate basic costs and revenue.',
      'Understand profit and working capital.',
    ],
    lessons: [
      {
        id: 'business-ideas',
        title: 'Understanding Business Opportunities',
        duration: 18,
        description: 'Learn how business ideas address customer needs.',
        objectives: [
          'Explain a business opportunity.',
          'Identify customer problems.',
          'Assess the usefulness of a business idea.',
        ],
        content: [
          'A business opportunity exists when a product or service can meet a need or solve a problem for customers.',
          'A good business idea should be based on understanding the people who may buy the product or service.',
          'Before starting, consider customer demand, competition, available resources and the costs involved.',
          'Do not invest money simply because an idea sounds attractive. Gather information and test your assumptions.',
          'Key takeaway: A business should solve a real customer problem and have a realistic way to generate income.',
        ],
      },
      {
        id: 'business-costs',
        title: 'Understanding Business Costs',
        duration: 20,
        description: 'Identify the costs involved in running a business.',
        objectives: [
          'Identify common business costs.',
          'Distinguish fixed and variable costs.',
          'Understand why cost records matter.',
        ],
        content: [
          'Business costs are the expenses incurred when starting and operating a business.',
          'Fixed costs generally remain stable over a period, such as regular rent. Variable costs change with business activity, such as some materials and stock costs.',
          'Keeping records of costs helps business owners understand how much it takes to provide their products or services.',
          'Without proper cost records, a business may set prices incorrectly or misunderstand its financial performance.',
          'Key takeaway: Know your costs before deciding how much to charge customers.',
        ],
      },
      {
        id: 'profit-cashflow',
        title: 'Profit and Cash Flow',
        duration: 22,
        description: 'Understand the difference between profit and cash flow.',
        objectives: [
          'Explain revenue and profit.',
          'Understand cash flow.',
          'Recognise the importance of working capital.',
        ],
        content: [
          'Revenue is the money a business earns from selling goods or services.',
          'Profit is what remains after the relevant business costs have been deducted from revenue.',
          'Cash flow describes the movement of money into and out of a business. A business may make sales but still experience cash shortages if customers pay late or expenses become due earlier.',
          'Working capital helps a business meet its everyday operating needs, such as buying stock and paying routine expenses.',
          'Key takeaway: Business owners need to understand both profitability and the availability of cash.',
        ],
      },
    ],
  },
];

const CATEGORIES = [
  'All',
  'Money Basics',
  'Budgeting',
  'Saving',
  'Borrowing',
  'Business',
];

export default function LearningCentreScreen() {
  const [selectedPath, setSelectedPath] =
    useState<LearningPath | null>(null);

  const [selectedLesson, setSelectedLesson] =
    useState<Lesson | null>(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All Levels');

  const allLessons = useMemo(
    () =>
      LEARNING_PATHS.flatMap(path =>
        path.lessons.map(lesson => ({
          ...lesson,
          pathTitle: path.title,
          pathId: path.id,
          level: path.level,
        })),
      ),
    [],
  );

  const filteredPaths = useMemo(() => {
    const query = search.trim().toLowerCase();

    return LEARNING_PATHS.filter(path => {
      const matchesCategory =
        category === 'All' || path.category === category;

      const matchesLevel =
        level === 'All Levels' || path.level === level;

      const matchesSearch =
        !query ||
        path.title.toLowerCase().includes(query) ||
        path.subtitle.toLowerCase().includes(query) ||
        path.description.toLowerCase().includes(query) ||
        path.category.toLowerCase().includes(query);

      return matchesCategory && matchesLevel && matchesSearch;
    });
  }, [search, category, level]);

  const totalLessons = LEARNING_PATHS.reduce(
    (total, path) => total + path.lessons.length,
    0,
  );

  const Header = ({
    title,
    subtitle,
    onBack,
  }: {
    title: string;
    subtitle: string;
    onBack?: () => void;
  }) => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        {onBack ? (
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
          >
            <Ionicons name="arrow-back" size={21} color={COLORS.ink} />
          </TouchableOpacity>
        ) : (
          <View style={styles.brandMark}>
            <Ionicons name="leaf" size={20} color={COLORS.lime} />
          </View>
        )}

        <View style={{ flex: 1 }}>
          <Text style={styles.brandText}>FINSTORY LEARNING</Text>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons name="book-outline" size={21} color={COLORS.green} />
        </View>
      </View>

      <Text style={styles.headerSubtitle}>{subtitle}</Text>
    </View>
  );

  const renderCatalogue = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <Header
        title="Learning Centre"
        subtitle="Build practical financial knowledge, one lesson at a time."
      />

      <View style={styles.introCard}>
        <View style={styles.introText}>
          <Text style={styles.introEyebrow}>YOUR LEARNING JOURNEY</Text>
          <Text style={styles.introTitle}>
            Learn skills that work in real life.
          </Text>
          <Text style={styles.introDescription}>
            Follow structured learning paths designed to help you
            understand money and make informed financial decisions.
          </Text>
        </View>

        <View style={styles.introIcon}>
          <Ionicons name="school-outline" size={36} color={COLORS.lime} />
        </View>
      </View>

      <View style={styles.overviewRow}>
        <View style={styles.overviewCard}>
          <Ionicons name="albums-outline" size={21} color={COLORS.green} />
          <Text style={styles.overviewNumber}>
            {LEARNING_PATHS.length}
          </Text>
          <Text style={styles.overviewLabel}>Learning paths</Text>
        </View>

        <View style={styles.overviewCard}>
          <Ionicons name="book-outline" size={21} color={COLORS.green} />
          <Text style={styles.overviewNumber}>{totalLessons}</Text>
          <Text style={styles.overviewLabel}>Lessons available</Text>
        </View>

        <View style={styles.overviewCard}>
          <Ionicons name="time-outline" size={21} color={COLORS.green} />
          <Text style={styles.overviewNumber}>3</Text>
          <Text style={styles.overviewLabel}>Learning levels</Text>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Explore learning paths</Text>
          <Text style={styles.sectionSubtitle}>
            Choose an area you want to improve.
          </Text>
        </View>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color={COLORS.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search learning paths..."
          placeholderTextColor={COLORS.muted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={19} color={COLORS.muted} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {CATEGORIES.map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterChip,
              category === item && styles.filterChipActive,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.filterText,
                category === item && styles.filterTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.levelRow}>
        {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setLevel(item)}
            style={[
              styles.levelChip,
              level === item && styles.levelChipActive,
            ]}
          >
            <Text
              style={[
                styles.levelText,
                level === item && styles.levelTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.resultsHeading}>
        <Text style={styles.sectionTitle}>Available programmes</Text>
        <Text style={styles.resultsCount}>
          {filteredPaths.length} programmes
        </Text>
      </View>

      {filteredPaths.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons
            name="search-outline"
            size={34}
            color={COLORS.muted}
          />
          <Text style={styles.emptyTitle}>No learning paths found</Text>
          <Text style={styles.emptyText}>
            Try another search term or change your filters.
          </Text>
          <TouchableOpacity
            onPress={() => {
              setSearch('');
              setCategory('All');
              setLevel('All Levels');
            }}
          >
            <Text style={styles.resetText}>Clear filters</Text>
          </TouchableOpacity>
        </View>
      ) : (
        filteredPaths.map(path => (
          <TouchableOpacity
            key={path.id}
            style={styles.pathCard}
            onPress={() => setSelectedPath(path)}
            activeOpacity={0.85}
          >
            <View
              style={[
                styles.pathIcon,
                { backgroundColor: path.color },
              ]}
            >
              <Ionicons name={path.icon} size={27} color={COLORS.green} />
            </View>

            <View style={styles.pathBody}>
              <View style={styles.pathCategoryRow}>
                <Text style={styles.pathCategory}>{path.category}</Text>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelBadgeText}>{path.level}</Text>
                </View>
              </View>

              <Text style={styles.pathTitle}>{path.title}</Text>
              <Text style={styles.pathSubtitle}>{path.subtitle}</Text>
              <Text style={styles.pathDescription} numberOfLines={2}>
                {path.description}
              </Text>

              <View style={styles.pathFooter}>
                <View style={styles.metaItem}>
                  <Ionicons
                    name="book-outline"
                    size={14}
                    color={COLORS.muted}
                  />
                  <Text style={styles.metaText}>
                    {path.lessons.length} lessons
                  </Text>
                </View>

                <View style={styles.metaItem}>
                  <Ionicons
                    name="time-outline"
                    size={14}
                    color={COLORS.muted}
                  />
                  <Text style={styles.metaText}>{path.duration}</Text>
                </View>

                <View style={styles.pathArrow}>
                  <Ionicons
                    name="arrow-forward"
                    size={17}
                    color={COLORS.green}
                  />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}

      <Text style={styles.footer}>
        FINSTORY • EDUCATION × ENTERTAINMENT × TECHNOLOGY
      </Text>
    </ScrollView>
  );

  const renderPathDetails = () => {
    if (!selectedPath) return null;

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Header
          title="Programme overview"
          subtitle="Review the learning outcomes and course content."
          onBack={() => setSelectedPath(null)}
        />

        <View style={styles.courseHero}>
          <View
            style={[
              styles.courseIcon,
              { backgroundColor: selectedPath.color },
            ]}
          >
            <Ionicons
              name={selectedPath.icon}
              size={34}
              color={COLORS.green}
            />
          </View>

          <Text style={styles.courseCategory}>
            {selectedPath.category.toUpperCase()}
          </Text>

          <Text style={styles.courseTitle}>{selectedPath.title}</Text>
          <Text style={styles.courseDescription}>
            {selectedPath.description}
          </Text>

          <View style={styles.courseMetaRow}>
            <View style={styles.courseMeta}>
              <Ionicons name="stats-chart-outline" size={16} color={COLORS.lime} />
              <Text style={styles.courseMetaText}>
                {selectedPath.level}
              </Text>
            </View>

            <View style={styles.courseMeta}>
              <Ionicons name="book-outline" size={16} color={COLORS.lime} />
              <Text style={styles.courseMetaText}>
                {selectedPath.lessons.length} lessons
              </Text>
            </View>

            <View style={styles.courseMeta}>
              <Ionicons name="time-outline" size={16} color={COLORS.lime} />
              <Text style={styles.courseMetaText}>
                {selectedPath.duration}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>What you will learn</Text>
          <Text style={styles.sectionSubtitle}>
            By completing this programme, you should be able to:
          </Text>

          {selectedPath.outcomes.map((outcome, index) => (
            <View key={index} style={styles.outcomeRow}>
              <View style={styles.outcomeIcon}>
                <Ionicons
                  name="checkmark"
                  size={16}
                  color={COLORS.green}
                />
              </View>
              <Text style={styles.outcomeText}>{outcome}</Text>
            </View>
          ))}
        </View>

        <View style={styles.detailSection}>
          <View style={styles.resultsHeading}>
            <View>
              <Text style={styles.sectionTitle}>Programme curriculum</Text>
              <Text style={styles.sectionSubtitle}>
                Lessons arranged in a learning sequence.
              </Text>
            </View>
            <Text style={styles.resultsCount}>
              {selectedPath.lessons.length} lessons
            </Text>
          </View>

          {selectedPath.lessons.map((lesson, index) => (
            <TouchableOpacity
              key={lesson.id}
              style={styles.lessonRow}
              onPress={() => setSelectedLesson(lesson)}
              activeOpacity={0.8}
            >
              <View style={styles.lessonNumber}>
                <Text style={styles.lessonNumberText}>
                  {String(index + 1).padStart(2, '0')}
                </Text>
              </View>

              <View style={styles.lessonInfo}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <Text style={styles.lessonDescription}>
                  {lesson.description}
                </Text>
                <View style={styles.lessonDuration}>
                  <Ionicons
                    name="time-outline"
                    size={13}
                    color={COLORS.muted}
                  />
                  <Text style={styles.lessonDurationText}>
                    {lesson.duration} min
                  </Text>
                </View>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={COLORS.muted}
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.noteCard}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={COLORS.green}
          />
          <Text style={styles.noteText}>
            Work through the lessons in order. Take time to understand
            each topic and apply the ideas to everyday financial decisions.
          </Text>
        </View>
      </ScrollView>
    );
  };

  const renderLesson = () => {
    if (!selectedLesson) return null;

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Header
          title="Lesson"
          subtitle="Read, understand and apply what you learn."
          onBack={() => setSelectedLesson(null)}
        />

        <View style={styles.lessonHero}>
          <View style={styles.lessonLabel}>
            <Ionicons name="book-outline" size={15} color={COLORS.lime} />
            <Text style={styles.lessonLabelText}>FINANCIAL LESSON</Text>
          </View>

          <Text style={styles.lessonHeroTitle}>
            {selectedLesson.title}
          </Text>

          <View style={styles.lessonHeroMeta}>
            <Ionicons name="time-outline" size={15} color="#d0e1d5" />
            <Text style={styles.lessonHeroMetaText}>
              {selectedLesson.duration} minutes
            </Text>
          </View>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Lesson overview</Text>
          <Text style={styles.lessonOverviewText}>
            {selectedLesson.description}
          </Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Learning objectives</Text>
          <Text style={styles.sectionSubtitle}>
            After this lesson, you should be able to:
          </Text>

          {selectedLesson.objectives.map((objective, index) => (
            <View key={index} style={styles.outcomeRow}>
              <View style={styles.outcomeIcon}>
                <Ionicons
                  name="checkmark"
                  size={16}
                  color={COLORS.green}
                />
              </View>
              <Text style={styles.outcomeText}>{objective}</Text>
            </View>
          ))}
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Lesson content</Text>

          {selectedLesson.content.map((paragraph, index) => (
            <View key={index} style={styles.paragraphBlock}>
              {index === 0 && (
                <Text style={styles.paragraphHeading}>Introduction</Text>
              )}
              <Text style={styles.paragraphText}>{paragraph}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.completeButton}
          onPress={() => {
            setSelectedLesson(null);
          }}
        >
          <Text style={styles.completeButtonText}>Back to programme</Text>
          <Ionicons
            name="arrow-forward"
            size={18}
            color={COLORS.darkGreen}
          />
        </TouchableOpacity>

        <Text style={styles.footer}>
          FINSTORY • KEEP LEARNING. KEEP GROWING.
        </Text>
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      {selectedLesson
        ? renderLesson()
        : selectedPath
        ? renderPathDetails()
        : renderCatalogue()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandMark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.darkGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginBottom: 3,
  },
  headerTitle: {
    color: COLORS.ink,
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#e9f4e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  introCard: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    overflow: 'hidden',
  },
  introText: {
    flex: 1,
  },
  introEyebrow: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 9,
  },
  introTitle: {
    color: COLORS.white,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '800',
    maxWidth: 230,
  },
  introDescription: {
    color: '#d0e1d5',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 9,
    maxWidth: 245,
  },
  introIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: 'rgba(200,239,131,0.13)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  overviewRow: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 28,
  },
  overviewCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 15,
    paddingVertical: 13,
    paddingHorizontal: 9,
  },
  overviewNumber: {
    color: COLORS.ink,
    fontSize: 19,
    fontWeight: '800',
    marginTop: 7,
  },
  overviewLabel: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 3,
  },
  sectionHeading: {
    marginBottom: 14,
  },
  sectionTitle: {
    color: COLORS.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  searchBox: {
    height: 49,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 12,
    paddingVertical: 0,
  },
  filterRow: {
    gap: 8,
    paddingBottom: 12,
  },
  filterChip: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  filterChipActive: {
    backgroundColor: COLORS.darkGreen,
    borderColor: COLORS.darkGreen,
  },
  filterText: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '700',
  },
  filterTextActive: {
    color: COLORS.white,
  },
  levelRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 22,
  },
  levelChip: {
    backgroundColor: '#edf1eb',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  levelChipActive: {
    backgroundColor: '#dcebd8',
  },
  levelText: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: '700',
  },
  levelTextActive: {
    color: COLORS.darkGreen,
  },
  resultsHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  resultsCount: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '700',
  },
  pathCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 15,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  pathIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathBody: {
    flex: 1,
  },
  pathCategoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  pathCategory: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  levelBadge: {
    backgroundColor: '#edf3e9',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  levelBadgeText: {
    color: COLORS.darkGreen,
    fontSize: 8,
    fontWeight: '700',
  },
  pathTitle: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19,
  },
  pathSubtitle: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '600',
    marginTop: 3,
  },
  pathDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 7,
  },
  pathFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginTop: 13,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: COLORS.muted,
    fontSize: 9,
  },
  pathArrow: {
    marginLeft: 'auto',
  },
  emptyState: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
  },
  emptyTitle: {
    color: COLORS.ink,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 12,
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 17,
  },
  resetText: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 14,
  },
  courseHero: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 22,
    padding: 20,
    marginBottom: 24,
  },
  courseIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },
  courseCategory: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  courseTitle: {
    color: COLORS.white,
    fontSize: 23,
    lineHeight: 29,
    fontWeight: '800',
    marginTop: 8,
  },
  courseDescription: {
    color: '#d0e1d5',
    fontSize: 11,
    lineHeight: 19,
    marginTop: 10,
  },
  courseMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
    paddingTop: 15,
    marginTop: 18,
  },
  courseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  courseMetaText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '600',
  },
  detailSection: {
    marginBottom: 25,
  },
  outcomeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 13,
  },
  outcomeIcon: {
    width: 23,
    height: 23,
    borderRadius: 8,
    backgroundColor: '#e4f1df',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outcomeText: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 11,
    lineHeight: 18,
    paddingTop: 2,
  },
  lessonRow: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 15,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginTop: 10,
  },
  lessonNumber: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: '#e9f4e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonNumberText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '800',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    color: COLORS.ink,
    fontSize: 12,
    fontWeight: '800',
  },
  lessonDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },
  lessonDuration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 7,
  },
  lessonDurationText: {
    color: COLORS.muted,
    fontSize: 9,
  },
  noteCard: {
    backgroundColor: '#e9f4e9',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    marginBottom: 20,
  },
  noteText: {
    flex: 1,
    color: COLORS.darkGreen,
    fontSize: 10,
    lineHeight: 17,
  },
  lessonHero: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 22,
    padding: 21,
    marginBottom: 24,
  },
  lessonLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  lessonLabelText: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  lessonHeroTitle: {
    color: COLORS.white,
    fontSize: 25,
    lineHeight: 32,
    fontWeight: '800',
    marginTop: 17,
  },
  lessonHeroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 15,
  },
  lessonHeroMetaText: {
    color: '#d0e1d5',
    fontSize: 10,
  },
  lessonOverviewText: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 9,
  },
  paragraphBlock: {
    marginTop: 15,
  },
  paragraphHeading: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 7,
  },
  paragraphText: {
    color: COLORS.ink,
    fontSize: 12,
    lineHeight: 22,
  },
  completeButton: {
    backgroundColor: COLORS.lime,
    borderRadius: 13,
    paddingVertical: 15,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 8,
  },
  completeButtonText: {
    color: COLORS.darkGreen,
    fontSize: 12,
    fontWeight: '800',
  },
  footer: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.7,
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 10,
  },
});
