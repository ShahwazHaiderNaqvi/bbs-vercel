'use client';
import Image from 'next/image';
import 'animate.css';
import Arrow from '../common/arrow';
import ScrollTrigger from 'react-scroll-trigger';
import { useEffect, useState } from 'react';
import ButtonCustom from '../common/button';
import Link from 'next/link';
import RecruitersComapnies from '../apply-online/RecruitersCompanies';
import MasterCourse from '../eligibility-criteria/masterCourse';
import SwiperComponent from '../home/congracts-section/swiper';
import CourseSlider from '../common/courseSlider';
import FutureReadyEng from '../common/futureReadyEng';
import AppService from '../services';
import Head from 'next/head';
import SeoWrapper from '../common/SeoWrapper';
const programHighlights = [
  { description: 'Programming Languages – Java, Python, C++, .NET' },
  { description: 'Software Development & Engineering' },
  { description: 'Database Management Systems (DBMS)' },
  { description: 'Artificial Intelligence & Machine Learning' },
  { description: 'Cloud Computing & Cybersecurity' },
  { description: 'Big Data Analytics' },
  { description: 'Mobile & Web Application Development' },
];

const careerProspectus = [
  {
    role: 'CAD/CAM Software Developer',
    description:
      'Designing and developing software solutions tailored for computer-aided design and manufacturing processes.',
  },
  {
    role: 'Testing Engineer',
    description:
      'Ensuring the reliability and functionality of CAD/CAM software through rigorous testing and quality assurance procedures.',
  },
  {
    role: 'System Analyst',
    description:
      'Analyzing user requirements and system specifications to design efficient CAD/CAM solutions that meet industry needs.',
  },
  {
    role: 'Technical Support Engineer',
    description:
      'Providing technical assistance and troubleshooting support to users encountering issues with CAD/CAM software or systems.',
  },
  {
    role: 'IT Technical Content Developer',
    description:
      'Creating technical documentation, tutorials, and training materials for CAD/CAM software users and developers.',
  },
  {
    role: 'System Database Administrator',
    description:
      'Managing databases and data repositories integral to CAD/CAM systems, ensuring data integrity, security, and accessibility.',
  },
];

const faculty = [
  {
    title: 'Mr. Rajat Singh',
    avatar: '/courses/dummyImage.webp',
    description: 'Lecturer',
    subDescription: 'Physics Department',
  },
  {
    title: 'Mr. Rajat Singh',
    avatar: '/courses/dummyImage.webp',
    description: 'Lecturer',
    subDescription: 'Physics Department',
  },
  {
    title: 'Mr. Rajat Singh',
    avatar: '/courses/dummyImage.webp',
    description: 'Lecturer',
    subDescription: 'Physics Department',
  },
  {
    title: 'Mr. Rajat Singh',
    avatar: '/courses/dummyImage.webp',
    description: 'Lecturer',
    subDescription: 'Physics Department',
  },
  {
    title: 'Mr. Rajat Singh',
    avatar: '/courses/dummyImage.webp',
    description: 'Lecturer',
    subDescription: 'Physics Department',
  },
  {
    title: 'Mr. Rajat Singh',
    avatar: '/courses/dummyImage.webp',
    description: 'Lecturer',
    subDescription: 'Physics Department',
  },
  {
    title: 'Mr. Rajat Singh',
    avatar: '/courses/dummyImage.webp',
    description: 'Lecturer',
    subDescription: 'Physics Department',
  },
];

const EligibilityTable = [
  {
    name: 'B. Tech.',
    duration: '4 yrs.',
    specialization: 'Computer Science & Engineering',
    eligibility:
      'Passed 10+2 examination with Physics and Mathematics as compulsory subjects along with Chemistry / Computer Science. With at least 50% marks in the above subjects, taken together and 50% marks overall',
    relaxation:
      'Five percent relaxation in the minimum eligibility is provided to SC/ST Category Students',
  },
  {
    name: 'B. Tech.(Lateral Entry).',
    duration: '3 yrs.',
    specialization: 'Computer Science & Engineering',
    eligibility:
      'With at least 50% in 3 years Diploma recognized by Board of Technical Education / University or B Sc (PCM)',
    relaxation:
      'Five percent relaxation in the minimum eligibility is provided to SC/ST Category Students',
  },
];

const majorTrack = [
  {
    head: 'AKTU-Affiliated Curriculum',
    body: 'Stay updated with industry-relevant subjects and the latest advancements in IT.',
  },
  {
    head: 'Experienced Faculty',
    body: 'Learn from highly qualified professors and industry experts who guide students throughout the MCA program.',
  },
  {
    head: 'State-of-the-Art Labs',
    body: 'Access modern computing facilities and high-performance labs, making it one of the best MCA colleges in UP for practical learning.',
  },
  {
    head: 'Industry Collaboration',
    body: 'Benefit from tie-ups with leading IT companies for internships, projects, and placements.',
  },
  {
    head: 'Career-Oriented Approach',
    body: 'Focus on AI, Data Science, Cloud Computing, and Cybersecurity to boost employability in top IT companies after completing your MCA at this college in UP.',
  },
];

const defaultState = {
  isLoading: false,
  facultyList: [],
};

const departmentId = 12;
const MCA = () => {
  const defaultAnimation = {
    courseOverview: false,
    highlights: false,
  };

  const [animationStart, setAnimationStart] = useState(defaultAnimation);

  const onEnterViewport = () => {
    setAnimationStart((prev) => ({
      ...prev,
      courseOverview: true,
      highlights: true,
    }));
  };

  const onExitViewport = () => {
    setAnimationStart((prev) => ({
      ...prev,
      courseOverview: true,
      highlights: true,
    }));
  };

  const [state, setState] = useState(defaultState);
  const fetchFacultyList = async () => {
    setState((prevState) => ({ ...prevState, isLoading: true }));
    const { data, error } = await AppService.getFacultyList();
    if (!error) {
      // Rehan Code for Category Filtering
      const facultyList = data.filter(
        (item: any) => item?.attributes?.department?.data?.id === departmentId
      );

      setState((prevState) => ({
        ...prevState,
        facultyList,
      }));
    }
    setState((prevState) => ({ ...prevState, isLoading: false }));
  };

  useEffect(() => {
    fetchFacultyList();
  }, []);
  return (
    <>
      <SeoWrapper
        title="Best MCA College in UP for Advanced IT and Software Skills"
        description="Join the top MCA college in UP at BBS College. Learn AI, Data Science, Cloud, and Cybersecurity with expert faculty, modern labs, and career-focused training."
        keywords="MCA College in UP"
      >
        {/* Hero Sectino */}
        <section className="">
          <div className="handleoverlflow w-[80%] m-auto grid md:grid-cols-2 grid-cols-1 justify-center items-center md:px-6 px-3 py-12">
            <div>
              <Image
                src={'/courses/mtech-icon.webp'}
                unoptimized={true}
                width={90}
                height={20}
                alt="M Tech Icon"
                className="animate__animated animate__fadeInLeftBig my-4 rotateAnimate"
              />
              <div>
                <h2 className="">PG Degree</h2>
                <div className="bg-secondary h-2 w-full"></div>
              </div>
              <h1 className="m-0">Master of Computer Applications (MCA)</h1>
              <h2 className="m-0">Affiliated to AKTU Lucknow</h2>
            </div>

            <div className="md:p-8 p-4">
              <Image
                src={'/courses/mtech.webp'}
                unoptimized={true}
                width={600}
                height={20}
                alt="M Tech"
                className="animate__animated animate__fadeInRight rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* Course Overveiw */}

        <section className="bg-gray handleoverlflow">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-6 md:px-24 px-6">
            <div data-aos="fade-right" className={`p-6 `}>
              <div>
                <h2>About the Program</h2>
                <h4 className="text-justify">
                  The MCA program at BBS College of Engineering & Technology,
                  one of the best MCA colleges in UP, is designed to provide
                  in-depth knowledge of computer applications, software
                  development, and emerging technologies. The curriculum follows
                  industry standards and emphasizes practical learning,
                  preparing students for dynamic careers in IT and the software
                  industries.
                </h4>
              </div>

              <div className="">
                <h2 className="uppercase">Why Choose MCA at BBS College?</h2>
                <div className="">
                  {majorTrack.map((item, index) => (
                    <div key={index}>
                      <div className="flex gap-3">
                        <h3 className="m-0 font-semibold uppercase text-pink">
                          {item.head}
                        </h3>
                      </div>
                      <h4 className="m-2">{item.body}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={`m-auto `} data-aos="fade-left">
              <div className="bg-secondary p-4 m-4 md:mr-12">
                <div className="p-4">
                  <h3 className="m-0">Duration</h3>
                  <h2 className="m-0">2 Years</h2>
                </div>
                <div className="p-4">
                  <h3 className="m-0">Programme Name</h3>
                  <h2 className="m-0">Master of Computer Applications (MCA)</h2>
                </div>
              </div>
              <div className="bg-primary text-whiteCol p-4 m-4 md:ml-12">
                <div className="p-4">
                  <h2 className="m-0">Eligibility</h2>
                  <h5 className="text-justify m-0">
                    Bachelor&apos;s degree in Computer Science, IT, or related
                    field with Mathematics as a subject in 10+2 or graduation.
                  </h5>
                </div>
                <div className="p-4">
                  <Link href={'apply-online'} target="blank">
                    <ButtonCustom
                      btnColor={'secondary'}
                      btnText={'Apply Online'}
                      textCol={'primary'}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Program Highliths */}

        <section className="md:p-12 py-6 " data-aos="zoom-in-up">
          <div className="w-[80%] m-auto bg-primary p-6 text-whiteCol">
            <div>
              <h2 className="text-secondary">Program Structure</h2>
              <h4 className="text-secondary">
                The two-year MCA program follows an industry-aligned curriculum
                covering:
              </h4>
              <div
                className={`md:columns-2 columns-1 
                            ${
                              animationStart.highlights
                                ? 'animate__animated animate__fadeInRight animate__slower'
                                : ''
                            }`}
              >
                {programHighlights.map((list: any, index) => (
                  <>
                    <div key={index} className="flex gap-3">
                      <Arrow />
                      <h4 className="m-2">{list.description}</h4>
                    </div>
                  </>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Future Ready */}
        <FutureReadyEng
          department={<>Department of Master of Computer Application</>}
        />

        {/* Advanced Options of Study */}
        {/* <ScrollTrigger onEnter={onEnterViewport} onExit={onExitViewport}> */}
        <section data-aos="fade-up-right" className="md:p-12 py-6  bg-gray">
          <div className="w-[80%] m-auto bg-secondary rounded-xl p-6 text-whiteCol">
            <div>
              <h2 className="text-primary  text-center">Career Prospects</h2>
              <div className="    m-auto ">
                <h3
                  className="bg-whiteCol rounded-md drop-shadow-md px-6 py-2
                    text-primary m-0"
                >
                  Graduates can pursue careers in Software Development, IT
                  Consultancy, Data Analytics, Cloud Computing, AI & ML, and
                  more. Top recruiters include TCS, Infosys, Wipro, HCL, IBM,
                  Capgemini, and other leading MNCs.
                </h3>
              </div>
            </div>
          </div>
        </section>
        {/* </ScrollTrigger> */}

        {/* Top Recruiters */}
        <div className="mt-12">
          <RecruitersComapnies />
        </div>

        {/* Eligibility  */}
        {/* <div className="md:p-12 p-8 ">
        <Eligibility EligibilityTable={EligibilityTable} />
      </div> */}

        {/* Faculty  */}
        {!!state.facultyList.length && (
          <div className="  bg-primary flex">
            <div className="lg:w-[85%] w-[90%] m-auto md:p-16 p-4  ">
              <h2 className="m-auto text-secondary text-center p-4">
                Our Faculty
              </h2>
              <CourseSlider elements={state.facultyList} />
            </div>
          </div>
        )}
      </SeoWrapper>
    </>
  );
};
export default MCA;
