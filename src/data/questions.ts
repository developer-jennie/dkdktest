import type { Question } from '../types'

export const questions: Question[] = [
  {
    id: 1,
    text: '내가 사랑하는 사람이, 점점 다른 사람에게 눈을 돌리기 시작한다.',
    choices: [
      {
        text: '그 사람 곁을 떠나지 못하고, 더 깊이 매달린다.',
        scores: { emotion: 20, dominance: -25, behavior: 15, ego: -25 },
        traits: { obsession: 25, survival: 20 },
      },
      {
        text: '그 사람에게서 마음을 정리하고 차갑게 돌아선다.',
        scores: { emotion: -25, dominance: 20, behavior: -10, ego: 15 },
        traits: { pride: 20, manipulation: 15 },
      },
      {
        text: '그 사람과 상대 모두 흔들 방법을 찾는다.',
        scores: { emotion: 5, dominance: 15, behavior: 20, ego: 15 },
        traits: { desire: 20, manipulation: 15 },
      },
    ],
  },
  {
    id: 2,
    text: '내가 차지하고 싶은 자리가 있다. 그런데 다른 사람이 거기 앉아 있다.',
    choices: [
      {
        text: '그 사람을 천천히 무너뜨릴 판을 짠다.',
        scores: { emotion: -25, dominance: 25, behavior: -25, ego: 15 },
        traits: { manipulation: 30, pride: 10 },
      },
      {
        text: '정면으로 부딪쳐서 직접 빼앗는다.',
        scores: { emotion: 15, dominance: 20, behavior: 25, ego: 20 },
        traits: { desire: 20, pride: 15 },
      },
      {
        text: '그 사람 옆에 자연스럽게 내 자리를 만든다.',
        scores: { emotion: 5, dominance: -10, behavior: -25, ego: -10 },
        traits: { manipulation: 20, obsession: 10 },
      },
    ],
  },
  {
    id: 3,
    text: '내가 한 일이 누군가의 인생을 흔들었다. 그러나 나는 그게 옳았다고 느낀다.',
    choices: [
      {
        text: '끝까지 그게 옳았다고 말한다.',
        scores: { emotion: 10, dominance: 15, behavior: 15, ego: 25 },
        traits: { narcissism: 30, pride: 20 },
      },
      {
        text: '겉으로는 사과하되, 마음 한 구석에선 절대 인정하지 않는다.',
        scores: { emotion: -15, dominance: 10, behavior: -15, ego: 20 },
        traits: { narcissism: 20, manipulation: 15, pride: 10 },
      },
      {
        text: '그게 옳았다는 걸 증명하려고 더 큰 일을 벌인다.',
        scores: { emotion: 5, dominance: 20, behavior: 20, ego: 25 },
        traits: { narcissism: 20, desire: 20 },
      },
    ],
  },
  {
    id: 4,
    text: '옆에 두기 가장 끌리는 사람은?',
    choices: [
      {
        text: '나만 바라보는 사람.',
        scores: { emotion: 25, dominance: -15, behavior: 10, ego: -20 },
        traits: { obsession: 30, survival: 10 },
      },
      {
        text: '나에게 쓸모 있는 사람.',
        scores: { emotion: -25, dominance: 25, behavior: -15, ego: 25 },
        traits: { manipulation: 25, pride: 15 },
      },
      {
        text: '나를 흔드는 사람.',
        scores: { emotion: 15, dominance: 10, behavior: 25, ego: 10 },
        traits: { desire: 25, narcissism: 10 },
      },
    ],
  },
  {
    id: 5,
    text: '마음에 안 드는 사람을 다루는 방식.',
    choices: [
      {
        text: '절대 내색하지 않는다. 대신 잊지도 않는다.',
        scores: { emotion: 10, dominance: -15, behavior: -20, ego: -15 },
        traits: { survival: 25, obsession: 15 },
      },
      {
        text: '주변 사람을 내 편으로 만들어 그 사람을 외롭게 만든다.',
        scores: { emotion: -15, dominance: 20, behavior: -25, ego: 15 },
        traits: { manipulation: 30 },
      },
      {
        text: '직접 부딪쳐서 한 번에 끝낸다.',
        scores: { emotion: 20, dominance: 20, behavior: 25, ego: 20 },
        traits: { pride: 20, desire: 20 },
      },
    ],
  },
  {
    id: 6,
    text: '내가 가장 두려워하는 것.',
    choices: [
      {
        text: '사랑하는 사람이 나를 떠나는 것.',
        scores: { emotion: 25, dominance: -25, behavior: 10, ego: -25 },
        traits: { survival: 25, obsession: 20 },
      },
      {
        text: '내 자리, 내 위신이 무너지는 것.',
        scores: { emotion: -10, dominance: 20, behavior: 5, ego: 25 },
        traits: { pride: 30, narcissism: 20 },
      },
      {
        text: '내가 통제할 수 없는 상황이 벌어지는 것.',
        scores: { emotion: -25, dominance: 25, behavior: -15, ego: 15 },
        traits: { manipulation: 25, pride: 10 },
      },
    ],
  },
  {
    id: 7,
    text: '내가 옳다고 믿는 일을 위해서라면, 나는 어디까지 갈 수 있나.',
    choices: [
      {
        text: '거짓말로 사람 마음 정도는 흔들 수 있다.',
        scores: { emotion: -20, dominance: 20, behavior: -25, ego: 10 },
        traits: { manipulation: 30 },
      },
      {
        text: '누군가의 인생 한 줄 정도는 무너뜨릴 수 있다.',
        scores: { emotion: 10, dominance: 15, behavior: 20, ego: 25 },
        traits: { narcissism: 25, desire: 15 },
      },
      {
        text: '그 사람도, 나도 다 무너지더라도 끝까지 간다.',
        scores: { emotion: 25, dominance: -10, behavior: 25, ego: -15 },
        traits: { obsession: 25, desire: 20 },
      },
    ],
  },
  {
    id: 8,
    text: '드라마 마지막 장면, 카메라가 나를 비춘다.',
    choices: [
      {
        text: '모든 것을 잃고 그 사람의 이름을 부른다.',
        scores: { emotion: 25, dominance: -25, behavior: 15, ego: -25 },
        traits: { obsession: 25, survival: 20 },
      },
      {
        text: '무너진 자리에 혼자 서서 마지막 불을 지른다.',
        scores: { emotion: 15, dominance: 10, behavior: 25, ego: 15 },
        traits: { desire: 25, narcissism: 20 },
      },
      {
        text: '왕좌에 앉은 채로 카메라를 향해 웃는다.',
        scores: { emotion: -25, dominance: 25, behavior: 5, ego: 25 },
        traits: { pride: 25, manipulation: 20 },
      },
    ],
  },
]
