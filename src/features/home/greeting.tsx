import Image from 'next/image';
import Link from 'next/link';
import Wrapper from '@/components/layout/wrapper';
import {
  GithubSVG,
  LinkedInSVG,
  UpworkSVG,
  InstagramSVG,
  FacebookSVG,
} from '@/components/icons/social-icons';
import ProfilePicture from '@public/assets/images/dp.png';
import SocialIconBadge from '@/components/ui/social-icon-badge';
import type { Dictionary } from '@/dictionaries';
import { CALENDLY_URL } from '@/config/site';
import { EDITION } from '@/editions';

export default function Greeting({ dict }: { dict: Dictionary }) {
  return (
    <>
      <Wrapper>
        <div className="header flex flex-row items-center justify-around bg-main-bg-color sm:flex-col-reverse md:flex-col-reverse">
          <div className="animate-slide-in-from-left info-div sm:flex sm:flex-col sm:items-center sm:justify-center md:flex md:flex-col md:items-center md:justify-center lg:w-50% xl:w-50% 2xl:ml-6 2xl:w-50%">
            <h1 className="primary-heading">{dict.home.greetingTitle}</h1>
            <p className="primary-text">{dict.home.greetingSubtitle}</p>
            <div className="socials mb-4 mt-5 flex flex-row gap-1 sm:justify-center md:justify-center">
              <Link href="https://github.com/HureraNadeem" passHref={true} target="_blank">
                <SocialIconBadge bgcolor={'black'}>
                  <GithubSVG />
                </SocialIconBadge>
              </Link>
              <Link href="https://www.linkedin.com/in/iamhurera/" passHref={true} target="_blank">
                <SocialIconBadge bgcolor={'rgb(0, 119, 181)'}>
                  <LinkedInSVG />
                </SocialIconBadge>
              </Link>
              <Link
                href="https://www.upwork.com/freelancers/~01604935e54f0437cf"
                passHref={true}
                target="_blank"
              >
                <SocialIconBadge bgcolor={'#14A800'}>
                  <UpworkSVG />
                </SocialIconBadge>
              </Link>
              <Link href="https://www.instagram.com/iamhurera/" passHref={true} target="_blank">
                <SocialIconBadge bgcolor={'rgb(214,41,118)'}>
                  <InstagramSVG />
                </SocialIconBadge>
              </Link>
              {/* <Link href="https://twitter.com/iamhurera" passHref={true} target='_blank'>
                                <SocialIconBadge bgcolor={"rgb(29, 161, 242)"}>
                                    <TwitterSVG />
                                </SocialIconBadge>
                            </Link> */}
              <Link href="https://www.facebook.com/iamhurera" passHref={true} target="_blank">
                <SocialIconBadge bgcolor={'rgb(24, 119, 242)'}>
                  <FacebookSVG />
                </SocialIconBadge>
              </Link>
            </div>
            {/* Resume and booking as a pair: one is the artefact to read,
                  the other the next step to take. Resume keeps the filled
                  treatment because it is what most visitors arrive for, and
                  booking is an outline so the two read as a choice — the same
                  pairing the contact page uses. */}
            <div className="mt-5 flex flex-row flex-wrap items-center gap-3 sm:justify-center md:justify-center">
              <Link
                href={EDITION.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="font-GoogleSans-Regular block max-w-max cursor-pointer rounded-md bg-text-color px-6 py-3 text-center font-sans text-lg font-medium leading-tight tracking-wide text-main-bg-color no-underline transition-transform duration-300 hover:scale-105"
              >
                {dict.common.resume}
              </Link>
              <Link
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                className="font-GoogleSans-Regular block max-w-max cursor-pointer rounded-md border border-text-color px-6 py-3 text-center font-sans text-lg font-medium leading-tight tracking-wide text-text-color no-underline transition-transform duration-300 hover:scale-105"
              >
                {dict.common.bookCall}
              </Link>
            </div>
          </div>

          {/* <Fade> */}
          <div className="animate-fade-in flex items-center justify-center sm:mb-8 md:mb-8 lg:w-50% xl:w-50% 2xl:w-50%">
            <div className="img-div flex items-center sm:h-80vw sm:w-80vw md:h-65vw md:w-65vw lg:h-432px lg:w-432px xl:h-432px xl:w-432px 2xl:h-432px 2xl:w-432px">
              <Image
                src={ProfilePicture}
                alt={dict.home.greetingTitle}
                priority
                style={{ borderRadius: '50%' }}
              />
            </div>
          </div>
          {/* </Fade> */}
        </div>
      </Wrapper>
    </>
  );
}
