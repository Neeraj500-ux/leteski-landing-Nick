import { links } from './links'

export const faqGroups = [
  {
    title: 'General questions',
    items: [
      {
        id: 1,
        question: 'What is leteski.com, and how does it work?',
        answer: (
          <>
            <p>leteski.com is a peer-to-peer skill exchange and community learning marketplace where people can learn new skills, teach what they know, and exchange skills with others.</p>
            <p>leteski provides three ways to participate:</p>
            <p><strong>Learn:</strong> Find teachers and learn new skills through online classes. You can choose paid learning opportunities or learn through a skill exchange without paying money.</p>
            <p><strong>Teach:</strong> Share your knowledge by offering online classes. You can set your teaching price and earn money when learners book your classes.</p>
            <p><strong>Skill Exchange:</strong> Exchange knowledge with another person without exchanging money. For example, if you know cooking and want to learn Python, you can connect with someone who knows Python and wants to learn cooking. Both participants teach each other the specific skills they want to exchange.</p>
            <p>To get started, visit <a href={links.home}>https://leteski.com/</a> and create an account. Choose whether you want to learn, teach, or exchange skills, complete your profile, and explore opportunities that match your interests.</p>
            <p>leteski brings learners and teachers together in one platform, making it possible to develop practical skills, share knowledge, and create earning opportunities through teaching.</p>
          </>
        ),
      },
      {
        id: 2,
        question: 'Is leteski free to use, or does it charge any platform fees?',
        answer: (
          <>
            <p>leteski provides different ways to learn and teach, and the costs depend on how you use the platform.</p>
            <p>Users can participate in Skill Exchange without exchanging money. In this option, two people teach each other the specific skills they want to learn.</p>
            <p>For paid learning, learners pay teachers for their classes. Teachers can set their own teaching prices and earn money by sharing their knowledge.</p>
            <p>leteski charges a 20% commission on teachers' earnings, including platform fees. The remaining amount goes to the teacher.</p>
            <p>Therefore, users can learn without spending money through Skill Exchange, choose paid classes, or earn money by teaching on leteski.</p>
          </>
        ),
      },
      {
        id: 3,
        question: 'What are the three ways to use leteski: Learn, Teach, and Skill Exchange?',
        answer: (
          <>
            <p>leteski offers three ways for people to participate in its skill-sharing and learning community.</p>
            <p><strong>Learn:</strong> If you want to develop a new skill, you can explore teachers and their available classes. You can learn by booking paid classes or by finding someone interested in a Skill Exchange.</p>
            <p><strong>Teach:</strong> If you have knowledge or skills that you want to share, you can create a teacher profile, offer online classes, set your teaching prices, and earn money when learners book your classes.</p>
            <p><strong>Skill Exchange:</strong> If you want to learn a skill without spending money, you can exchange knowledge with another person. Both participants teach each other the specific skills they want to learn. For example, one person can teach cooking in exchange for learning Python from the other person.</p>
            <p>These three options allow users to learn new skills, earn through teaching, or develop skills through mutual knowledge sharing.</p>
          </>
        ),
      },
      {
        id: 4,
        question: 'Do I need any qualifications or experience to join leteski?',
        answer: (
          <>
            <p>You can join leteski to explore learning, teaching, or skill-exchange opportunities.</p>
            <p>If you want to become a teacher, you need to provide information about your skills, proficiency level, qualifications, and relevant experience while creating your teacher profile. This information helps learners understand your knowledge and teaching background.</p>
            <p>You can select your proficiency level, describe what you want to teach, add relevant qualifications, and provide your teaching experience.</p>
            <p>The requirements for teacher profile verification may depend on leteski's applicable approval process. You should provide accurate information about your qualifications and experience when registering.</p>
          </>
        ),
      },
      {
        id: 5,
        question: 'Can I use leteski through both its website and mobile application?',
        answer: (
          <>
            <p>Yes, leteski is available through its website and mobile application.</p>
            <p>You can visit the official website at <a href={links.home}>www.leteski.com</a> to explore the platform, create an account, discover learning opportunities, find teachers, and explore Skill Exchange options.</p>
            <p>You can also use the leteski mobile application to access its platform features through your mobile device.</p>
            <p>Both options provide access to leteski's learning, teaching, and skill-exchange opportunities, allowing users to participate in the community conveniently.</p>
          </>
        ),
      },
    ],
  },
  {
    title: 'Questions about becoming a teacher on leteski',
    items: [
      {
        id: 6,
        question: 'How can I become a teacher on leteski?',
        answer: (
          <>
            <p>Becoming a teacher on leteski is simple. Visit the leteski website or open the mobile application and create an account. Select the Teach option to start your teacher registration.</p>
            <p>During registration, you need to provide your basic details, select the categories and skills you want to teach, choose your proficiency level, set your teaching price, and write a description of your skills.</p>
            <p>You will also be asked to provide information about your qualifications, languages, teaching experience, and availability. Once you complete your profile, submit it for the applicable verification and approval process.</p>
            <p>After your teacher profile is approved, you can offer classes on leteski and connect with learners interested in your skills.</p>
          </>
        ),
      },
      {
        id: 7,
        question: 'How much commission does leteski charge teachers?',
        answer: (
          <>
            <p>leteski charges a 20% commission on teachers' earnings, including platform fees.</p>
            <p>For example, if a class generates ₹1,000 in teaching revenue, ₹200 is deducted as the platform commission and fees, and the remaining ₹800 goes to the teacher.</p>
            <p>This commission helps support the platform and its services while allowing teachers to earn by sharing their knowledge and skills.</p>
          </>
        ),
      },
      {
        id: 8,
        question: 'How can I earn money by teaching on leteski?',
        answer: (
          <>
            <p>leteski allows people to earn money by sharing their knowledge and teaching skills online. If you have expertise in a particular subject or skill, you can create a teacher profile and offer classes to learners interested in learning from you.</p>
            <p>To start earning, register as a teacher, complete your profile, select the skills you want to teach, set your teaching price, and provide your availability.</p>
            <p>When learners discover your profile and book your classes, you can teach them online and earn money from your teaching sessions.</p>
            <p>You can teach different skills, such as programming, languages, music, cooking, photography, fitness, and many more.</p>
            <p>leteski provides an opportunity to turn your knowledge and skills into an earning opportunity without needing to work as a full-time teacher.</p>
          </>
        ),
      },
      {
        id: 9,
        question: 'Do I need a degree or certificate to teach on leteski?',
        answer: (
          <>
            <p>You can register on leteski to share your knowledge and teaching skills. During teacher registration, you are asked to provide information about your qualifications, skills, proficiency level, and relevant experience.</p>
            <p>You should provide accurate details about your educational background, certificates, professional experience, or previous teaching experience.</p>
            <p>A formal degree or certificate may not be required for every teaching category. Requirements may depend on the skill being taught and the platform's verification and approval process.</p>
            <p>The important thing is to provide genuine information about your knowledge and ability to teach the selected skill.</p>
          </>
        ),
      },
      {
        id: 10,
        question: 'How can I withdraw my earnings from leteski?',
        answer: (
          <>
            <p>Teachers can withdraw their available earnings from leteski through the platform's withdrawal facility.</p>
            <p>Once you start earning by conducting paid classes, you can check your available balance and request a withdrawal.</p>
            <p>leteski currently does not have a minimum withdrawal limit, so teachers do not need to wait until they reach a specific minimum earning amount before requesting a withdrawal.</p>
            <p>Available payment methods include options such as UPI and bank transfer.</p>
            <p>Teachers should ensure that their payment details are accurate when requesting withdrawals so that the payment can be processed correctly.</p>
          </>
        ),
      },
    ],
  },
  {
    title: 'Questions about learning on leteski',
    items: [
      {
        id: 11,
        question: 'How can I find and book a teacher on leteski?',
        answer: (
          <>
            <p>Finding a teacher on leteski is a simple process. Visit the leteski website or open the mobile application and create a learner account. Once you complete your registration, you can explore available teachers and discover people offering classes in different skill categories.</p>
            <p>Browse teacher profiles to learn about their skills, proficiency levels, teaching experience, class descriptions, and pricing. Choose a teacher whose knowledge and teaching availability match your learning requirements.</p>
            <p>After selecting a teacher, you can proceed with the available class-booking process on the platform. Once your booking is completed, you can attend the scheduled class and start learning a new skill.</p>
          </>
        ),
      },
      {
        id: 12,
        question: 'Can I learn new skills on leteski without paying money?',
        answer: (
          <>
            <p>Yes, leteski provides an opportunity to learn new skills without paying money through its Skill Exchange feature.</p>
            <p>Skill Exchange works through mutual knowledge sharing. You connect with someone who wants to learn a skill you can teach and who can teach you a skill you want to learn.</p>
            <p>For example, if you know graphic design and want to learn digital marketing, you can find someone who knows digital marketing and wants to learn graphic design. You teach graphic design, and the other person teaches digital marketing.</p>
            <p>In this way, both participants learn something new by sharing their knowledge without exchanging money.</p>
            <p>You can also choose paid classes if you prefer learning directly from a teacher without participating in a skill exchange.</p>
          </>
        ),
      },
      {
        id: 13,
        question: 'How do I cancel or reschedule a class on leteski?',
        answer: (
          <>
            <p>If you have booked a class on leteski and cannot attend it at the scheduled time, you should check the class management options available in your account.</p>
            <p>Depending on the available options, you may be able to cancel a scheduled class or coordinate a suitable alternative time with the teacher.</p>
            <p>To manage your class, log in to your leteski account, go to the relevant class or booking section, and check the available actions.</p>
            <p>Before cancelling or rescheduling, review the applicable class cancellation and rescheduling policies to understand the conditions.</p>
          </>
        ),
      },
      {
        id: 14,
        question: 'Are classes conducted online through leteski?',
        answer: (
          <>
            <p>Yes, leteski is an online learning platform where teachers and learners can connect to conduct educational sessions and share knowledge.</p>
            <p>Teachers can offer online classes in different skill categories, allowing learners to develop practical knowledge without needing to attend a physical classroom.</p>
            <p>Whether you want to learn programming, languages, music, cooking, photography, or another skill, you can explore teachers offering relevant classes on leteski.</p>
            <p>This online learning approach makes it possible for people to connect and learn from different locations.</p>
          </>
        ),
      },
      {
        id: 15,
        question: 'Can I learn multiple skills from different teachers on leteski?',
        answer: (
          <>
            <p>Yes, leteski allows learners to explore different skills and connect with teachers offering classes in various categories.</p>
            <p>You are not limited to learning just one skill or learning from only one teacher. You can explore different teacher profiles, discover new subjects, and choose classes according to your interests and learning goals.</p>
            <p>For example, you can learn Python from one teacher, improve your English with another teacher, and take photography classes from someone else.</p>
            <p>This gives you the opportunity to develop multiple skills, learn from different people, and continue improving your knowledge through leteski.</p>
          </>
        ),
      },
    ],
  },
  {
    title: 'Questions about Skill Exchange on leteski',
    items: [
      {
        id: 16,
        question: 'What is Skill Exchange, and how does it work on leteski?',
        answer: (
          <>
            <p>Skill Exchange is a feature on leteski that allows two people to exchange their knowledge and skills without exchanging money. Instead of paying for a class, both participants teach each other something they want to learn.</p>
            <p>For example, if you know cooking and want to learn Python, you can connect with someone who knows Python and wants to learn cooking. You teach that person cooking, and they teach you Python.</p>
            <p>Both participants benefit from the exchange because they get an opportunity to learn a new skill while sharing something they already know.</p>
            <p>leteski makes it easier for people to discover others with complementary learning and teaching interests and connect through mutual skill sharing.</p>
          </>
        ),
      },
      {
        id: 17,
        question: 'Can I exchange my skills without spending money?',
        answer: (
          <>
            <p>Yes, you can exchange skills on leteski without spending money through the Skill Exchange feature.</p>
            <p>Skill Exchange is based on mutual learning rather than monetary payment. You offer to teach a skill you already know in return for learning another skill from someone else.</p>
            <p>For example, if you know graphic design and want to learn Excel, you can connect with someone who knows Excel and wants to learn graphic design.</p>
            <p>You teach graphic design, and the other person teaches you Excel. Both participants exchange their knowledge without paying for the learning sessions.</p>
          </>
        ),
      },
      {
        id: 18,
        question: 'Do both people need to teach each other something in a Skill Exchange?',
        answer: (
          <>
            <p>Yes, Skill Exchange on leteski is based on mutual teaching and learning. Both participants need to offer a skill that the other person wants to learn.</p>
            <p>It is not simply about finding someone who can teach you something for free. Both people participate by sharing their own knowledge and learning from each other.</p>
            <p>For example:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Person A knows guitar and wants to learn photography.</li>
              <li>Person B knows photography and wants to learn guitar.</li>
            </ul>
            <p>Person A teaches guitar to Person B, while Person B teaches photography to Person A.</p>
            <p>This creates a mutual learning arrangement where both participants contribute their knowledge and receive an opportunity to develop a new skill without exchanging money.</p>
          </>
        ),
      },
      {
        id: 19,
        question: 'How can I create a Skill Exchange profile on leteski?',
        answer: (
          <>
            <p>To create a Skill Exchange profile on leteski, visit the official website or open the mobile application and start the account registration process.</p>
            <p>Select the Skill Exchange option during registration. You will need to provide your basic account details and specify the skills you can teach and the skills you want to learn.</p>
            <p>Choose skills that you can genuinely teach and identify the skills you are interested in learning. Providing accurate information helps other users understand what you can offer and what you are looking for in a skill exchange.</p>
            <p>After completing your profile, you can explore potential skill-exchange opportunities and connect with people whose learning and teaching interests match yours.</p>
          </>
        ),
      },
      {
        id: 20,
        question: 'Can I switch from a Teacher or Learner account to a Skill Exchange account?',
        answer: (
          <>
            <p>Yes, leteski provides a Skill Exchange option for people who want to exchange knowledge instead of participating only in paid learning or teaching.</p>
            <p>If you already have a Teacher or Learner account and want to participate in Skill Exchange, you can explore the available account or skill-management options in your leteski profile.</p>
            <p>The purpose is to allow users to participate in mutual skill sharing by identifying the skills they can teach and the skills they want to learn.</p>
            <p>For the exact account-switching procedure, follow the options available in your current leteski account, as the steps may depend on your account configuration.</p>
          </>
        ),
      },
    ],
  },
]
