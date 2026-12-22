import styled from "@emotion/styled";
import StyledLink from "@/components/ui/Link";
import mockupImg from "@/assets/images/home/HehkMockup.webp";

// Same layout as the other project slides: text left, mockup right,
// stacked with the image on top in portrait.
const Container = styled.div`
  height: 100dvh;
  max-width: 80vw;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: var(--space-lg);

  @media (orientation: portrait) {
    flex-direction: column-reverse;
    justify-content: center;
    align-items: center;
    height: 100dvh;
  }

  @media (orientation: portrait) and (max-width: 576px) {
    height: 100dvh;
    max-height: -webkit-fill-available;
    max-width: 85vw;
    gap: var(--space-md);
  }
`;

const TextContainer = styled.div`
  width: 100%;
`;

const ImgContainer = styled.div`
  width: 40vw;

  @media (orientation: portrait) {
    width: 65dvw;
  }

  @media (orientation: portrait) and (max-width: 34.5em) {
    width: 80dvw;
  }
`;

const MockupImg = styled.img`
  width: 100%;
  height: auto;
  object-fit: contain;
`;

const Text = styled.p`
  margin-top: var(--space-lg);
  margin-bottom: var(--space-xxl);
`;

const HehkSection = () => {
  return (
    <Container>
      <div>
        <TextContainer>
          <h2>hehk. – A running game built with AI</h2>
          <Text>
            Running is more fun with friends, but finding the time to run
            together is hard. hehk. lets friends duel on their own runs. I took
            it from a playful AI prototype to an app live on iPhone, shaping it
            in short loops with real users along the way.
          </Text>
          <StyledLink to="/hehk">Read more</StyledLink>
        </TextContainer>
      </div>

      <div>
        <ImgContainer>
          <MockupImg
            src={mockupImg}
            alt="Three hehk. screens: a distance duel, the home screen and weekly goals"
          />
        </ImgContainer>
      </div>
    </Container>
  );
};

export default HehkSection;
