import { services, isServiceApproved } from '@/data/services';

export const implantPath = '/services/dental-implants/';
export const implantTitle = 'Dental implants in Panaiyur, ECR, Chennai';
export const implantsApproved = services.some(
  (s) => s.slug === 'dental-implants' && isServiceApproved(s),
);

export const guides = [
  {
    slug: 'fixed-teeth-restoration',
    name: 'Fixed teeth restoration',
    title: 'Dental Implant for Fixed Restoration of Teeth',
    seoTitle: 'Fixed Teeth with Dental Implants in Panaiyur, ECR',
    summary:
      'Compare an implant crown for one missing tooth with a fixed bridge for a wider gap. Plan your consultation at META DENTAL in Panaiyur, Chennai.',
    image: '/images/results/dental-implant-fixed-restoration.jpeg',
    ratio: '4160 / 1893',
    alt: 'Two dental implants in place before the replacement teeth are fitted',
    caption:
      'The photo shows the supports for the restoration. The finished teeth are a separate part of the treatment.',
    sections: [
      [
        'What does “fixed” mean?',
        'A fixed restoration stays in place when you eat and clean your teeth. The implant provides support in the jaw. The crown or bridge is the part you see when you smile.',
      ],
      [
        'One missing tooth or a wider gap?',
        'For a single gap, ask whether an implant can support an individual crown. For several missing teeth together, a bridge can carry several replacement teeth. Ask your dentist to show you which teeth would be connected and where the supports would sit.',
      ],
      [
        'Comparing your options',
        'A bridge can also use neighbouring teeth for support. Ask how each option would affect those teeth, how you would clean around the restoration and whether a removable partial denture is an option. Gum health, the available bone and your bite all matter when planning treatment.',
      ],
      [
        'What to ask for in an estimate',
        'Ask for separate figures for assessment and imaging, implant placement, connecting parts and the final crown or bridge. Check whether temporary teeth and follow-up visits are included.',
      ],
    ],
    questions: [
      {
        q: 'Will I leave the first visit with a fixed tooth?',
        a: 'The first visit is for assessment and planning. Ask what you could wear while healing and when your dentist expects to fit the final restoration.',
      },
      {
        q: 'How will I clean under a bridge?',
        a: 'Ask for a demonstration using the planned bridge design. Your dentist can show you where to pass a small brush or special floss and how to reach the supports.',
      },
    ],
    related: '/services/crowns-bridges/',
    relatedName: 'Dental crowns and bridges',
  },
  {
    slug: 'lower-full-arch-fixed-teeth',
    name: 'Lower full arch fixed teeth',
    title: 'Implant-Supported Lower Full Arch Fixed Teeth',
    seoTitle: 'Lower Full Arch Dental Implants in Panaiyur, ECR',
    summary:
      'Explore fixed replacement teeth for the entire lower jaw and compare them with removable dentures at META DENTAL on ECR in Panaiyur, Chennai.',
    image: '/images/results/lower-full-arch.jpeg',
    ratio: '1600 / 975',
    alt: 'Curved row of lower replacement teeth with pink gum material and metal connectors underneath',
    caption:
      'The lower arch shown from the front. The pink section represents gum tissue. The connectors sit underneath the teeth.',
    sections: [
      [
        'What is a lower full arch?',
        'The lower arch is the complete row of teeth in your lower jaw. A fixed full arch bridge replaces that row as a unit supported by implants. The photograph shows the replacement teeth outside the mouth, so you can see their shape and the attachment points.',
      ],
      [
        'Fixed bridge or removable lower denture?',
        'A fixed bridge stays in your mouth for daily cleaning. An implant-retained removable denture clips onto supports and comes out for cleaning. A conventional lower denture rests on the gums. Ask to see how each option fits and how much space you would have for cleaning.',
      ],
      [
        'If you already wear a lower denture',
        'Bring it to your consultation. Explain when it moves, where it rubs and which foods are difficult to chew. Ask how the planned lower teeth would meet your upper teeth and whether the shape of your existing denture could help with planning.',
      ],
      [
        'Planning appointments and costs',
        'Ask for a timeline covering assessment, any preparatory work, healing, temporary teeth and the final bridge. Request a written estimate that separates those stages and identifies any later maintenance or repair charges.',
      ],
    ],
    questions: [
      {
        q: 'Does every lower tooth need its own implant?',
        a: 'A full arch bridge can share supports across the jaw. The number and position of implants depend on the examination, imaging and bridge design.',
      },
      {
        q: 'Can I remove fixed lower teeth at home?',
        a: 'A fixed bridge is designed to stay attached. If being able to take the teeth out yourself is important, discuss a removable option and ask to compare the cleaning routines.',
      },
    ],
    related: '/services/dentures/',
    relatedName: 'Complete and partial dentures',
  },
];
export const guidePath = (guide: (typeof guides)[number]) => implantPath + guide.slug + '/';
