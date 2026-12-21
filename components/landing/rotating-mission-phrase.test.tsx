import { act, render, screen } from "@testing-library/react";
import { RotatingMissionPhrase } from "./rotating-mission-phrase";

function mockReducedMotion(matches: boolean) {
  window.matchMedia = vi
    .fn()
    .mockReturnValue({ matches }) as unknown as typeof window.matchMedia;
}

function visiblePhrase(container: HTMLElement) {
  return container.querySelector('[aria-hidden="true"]');
}

describe("RotatingMissionPhrase", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("cycles orange 'people power', green 'economic stability', then yellow 'democracy'", () => {
    mockReducedMotion(false);
    const { container } = render(<RotatingMissionPhrase />);

    expect(visiblePhrase(container)).toHaveTextContent("people power");
    expect(visiblePhrase(container)).toHaveClass("text-primary-orange");

    act(() => {
      vi.advanceTimersByTime(2800);
    });
    expect(visiblePhrase(container)).toHaveTextContent("economic stability");
    expect(visiblePhrase(container)).toHaveClass("text-accent-green");

    act(() => {
      vi.advanceTimersByTime(2800);
    });
    expect(visiblePhrase(container)).toHaveTextContent("democracy");
    expect(visiblePhrase(container)).toHaveClass("text-accent-gold");

    act(() => {
      vi.advanceTimersByTime(2800);
    });
    expect(visiblePhrase(container)).toHaveTextContent("people power");
  });

  it("stays on the first phrase when the user prefers reduced motion", () => {
    mockReducedMotion(true);
    const { container } = render(<RotatingMissionPhrase />);

    act(() => {
      vi.advanceTimersByTime(10_000);
    });
    expect(visiblePhrase(container)).toHaveTextContent("people power");
  });

  it("exposes all phrases to screen readers", () => {
    mockReducedMotion(false);
    render(<RotatingMissionPhrase />);

    expect(
      screen.getByText("people power, economic stability, and democracy"),
    ).toHaveClass("sr-only");
  });
});
