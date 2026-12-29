/* ===========================================================
   TATTON PROJECTS — posts.js
   ===========================================================
   THIS IS THE ONLY FILE YOU EDIT TO BLOG.

   To publish a post:
     1. Copy the whole block between { and }
     2. Paste it at the TOP of the list (newest first)
     3. Fill it in, save, re-upload the folder
     4. It appears on blog.html automatically

   WRITING THE BODY
   Use these markers at the start of a line:

     ## Heading             a section heading
     - bullet point         a bulleted list item
     > quote                a pulled-out quote
     [image:filename.jpg]   a photo from your /images folder
     [caption:some text]    a caption under that photo

   Everything else becomes a normal paragraph.
   Leave a blank line between paragraphs.

   Inside any line:
     **bold**  *italic*  [link text](https://www.tatton-projects.co.uk/costs)

   TIPS THAT ACTUALLY MATTER FOR GOOGLE
     · title      — write it like someone would search it
     · summary    — this is what shows in Google. 150 chars.
     · Answer a real question. One post that genuinely answers
       "what does a Cat B fit-out cost" beats ten posts of news.
   =========================================================== */

const POSTS = [

  {
    slug: "do-i-need-a-structural-engineer-for-an-extension",
    title: "Do I need a structural engineer for an extension?",
    seoTitle: "Do I need a structural engineer for an extension?",
    summary: "Most extensions need a structural engineer's calculations for steels, lintels and foundations. When you do, what the engineer produces and who arranges it.",
    metaDescription: "Most extensions need a structural engineer's calculations for steels, lintels and foundations. When you do, what they produce and who arranges it.",
    date: "2026-12-10",
    author: "Dave Groom",
    category: "Advice",
    readTime: "5 min",
    image: "images/wilmslow-02-during.jpg",
    featured: false,
    faqTitle: "Common questions about structural engineers and extensions",
    faqs: [
      ["Do I need a structural engineer for a single storey extension?", "Usually, yes. Opening up the back of the house into a single-storey extension almost always means a steel beam, and Building Control will want calculations showing it, its padstones and the foundations will carry the load. A very simple extension built to the guidance in Approved Document A may need less, so ask your building control body early."],
      ["Do I need steel calculations for an extension?", "If the extension needs a steel beam, yes. Building Control will expect a structural engineer's calculations and details for the beam, what it bears on and how it connects, before it goes in. Your builder should not be choosing the steel size on site."],
      ["Who arranges the structural engineer?", "Usually whoever is producing the Building Regulations drawings, whether that's your architect or technologist, or the builder on a design-and-build job. Agree who appoints the engineer and who pays their fee before the drawings start."],
      ["Does a structural engineer need to visit the house?", "Often, yes, especially where walls are coming out or the existing structure is unclear. The engineer needs to know what's carrying what. Opening up during the build can still reveal something different, and the engineer then updates the design."]
    ],
    body: `Usually, yes. Almost every extension needs a steel beam, a lintel over a new opening, or foundations that Building Control will want proved. Approved Document A sets out what the structure must do, and a structural engineer's calculations and details are how most extensions show it. A very simple single-storey extension may need less, but that's the exception.

The engineer isn't there to slow the job down. Their calculations are what the builder builds from and what Building Control checks the work against.

## When does an extension need structural calculations?

These are the usual triggers on a house extension:

- **Opening up the back wall.** Joining the extension to the house almost always means a steel beam where the wall was, sitting on padstones.
- **Removing internal walls.** If a wall is carrying floors or a roof, its load has to go somewhere. See [removing a load-bearing wall](https://www.tatton-projects.co.uk/blog/removing-a-load-bearing-wall).
- **Two storeys or a heavy roof.** More load on the foundations, and often steels at first floor too.
- **Wide glazing.** Large sliders and bifolds need a beam above them that won't deflect.
- **Poor or uncertain ground, trees or drains.** The foundation design changes, and the engineer specifies it.

## What does a structural engineer actually produce?

Calculations showing each beam, lintel and foundation is the right size, and drawings or details showing how it goes together: bearings, padstones, connections and fire protection where needed. These go to Building Control with the rest of the Building Regulations package.

Planning drawings don't include any of this. A builder pricing from planning drawings alone is guessing at the structure, which is why so many extension quotes move once the calculations arrive.

## Is it a legal requirement?

The legal requirement is that the work complies with the Building Regulations 2010, including Part A on structure, and an extension is building work under them. The regulations don't say a structural engineer must do the design.

In practice, Building Control has to be satisfied the structure works. For a steel beam or anything beyond the simple cases covered by the guidance in Approved Document A, calculations from an engineer are how that's shown.

## Who arranges the engineer, and when?

Usually whoever draws the Building Regulations package, which might be your architect, an architectural technologist, or the builder on a design-and-build job. [Do I need an architect for an extension?](https://www.tatton-projects.co.uk/blog/do-i-need-an-architect-for-an-extension) covers those routes.

Get the calculations before you ask builders for fixed prices. Steel, padstones and foundation depths are real costs, and quotes are only comparable when everyone prices the same structure.

## Does the structure affect the party wall and the neighbours?

Often. Cutting a steel into a party wall, or digging foundations near a neighbour's, is work you must give notice for under the Party Wall Act. GOV.UK says notice goes between two months and a year before work starts, so the engineer's design needs to be ready early. See [the Party Wall Act explained](https://www.tatton-projects.co.uk/blog/party-wall-act-explained).

## What has the structure involved on our extensions?

On our [Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house), circa £375,000, the full-width rear extension came with structural alterations and steelwork through a 1930s detached house taken back to brick.

[image:wilmslow-02-during.jpg]
[caption:Wilmslow: the rear extension going in on a 1930s detached house]

The [Didsbury extension](https://www.tatton-projects.co.uk/work/didsbury-extension), circa £160,000, was a single-storey rear extension with structural alterations and steelwork, opening the kitchen to the garden through minimal-frame sliders and rooflights. In Hale, a basement conversion needed structural underpinning beneath the existing house.

## What does Building Control check on site?

Building Control inspects at set stages, including foundations, and will want to see the steel in place before it's covered up. [What Building Control inspect on an extension](https://www.tatton-projects.co.uk/blog/building-control-inspections-extension) goes through them.

If you're planning an extension, send us the drawings and calculations if you have them, or the house and what you want from it. More on how we work is on our [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) page.

## Sources

- [Structure: Approved Document A](https://www.gov.uk/government/publications/structure-approved-document-a), GOV.UK
- [The Building Regulations 2010, regulation 3 (meaning of building work)](https://www.legislation.gov.uk/uksi/2010/2214/regulation/3), legislation.gov.uk
- [Building regulations approval](https://www.gov.uk/building-regulations-approval), GOV.UK
- [Party walls and building work](https://www.gov.uk/party-walls-building-works), GOV.UK`
  },

  {
    slug: "office-fit-out-building-regulations",
    title: "Does an office fit-out need Building Regulations approval?",
    seoTitle: "Office fit-out Building Regulations: approval and sign-off",
    summary: "Most office fit-outs need Building Regulations approval, and offices must use a full plans application. What counts, Cat A vs Cat B, and how sign-off works.",
    metaDescription: "Most office fit-outs need Building Regulations approval, and offices must use full plans. What counts as building work and how sign-off works.",
    date: "2026-12-10",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "5 min",
    image: "images/stockport-02-positions.jpg",
    featured: false,
    faqTitle: "Common questions about Building Regulations and office fit-outs",
    faqs: [
      ["Does a Cat A fit-out need Building Regulations approval?", "Usually. A Cat A fit-out puts in or changes lighting, heating, cooling and ventilation, and often toilets, which are controlled services or fittings under the Building Regulations. Ceilings and raised floors on their own may not be, so check the scope with a building control body."],
      ["Can I use a building notice for an office fit-out?", "No. Regulation 12(3) of the Building Regulations 2010 says that where the Regulatory Reform (Fire Safety) Order 2005 applies to the building, which it does to offices, you must make a full plans application. A registered building control approver is the other route."],
      ["Who signs off an office fit-out?", "The building control body you chose: the local authority's building control or a registered building control approver. When the work is complete and they're satisfied, you get a completion certificate. GOV.UK says that usually follows within eight weeks of completion."],
      ["Do I need Building Regulations for new office partitions?", "Often, yes. New partitions can change escape routes and travel distances, and that makes the work a material alteration under the regulations. Glass meeting rooms and pods in an open floor still need checking against the fire strategy."]
    ],
    body: `Most office fit-outs do. Moving partitions that change escape routes, adding toilets or kitchens, and new lighting, heating or cooling all count as building work under the Building Regulations 2010. Because offices fall under the Fire Safety Order, the application has to be full plans, not a building notice, and the job finishes with a completion certificate.

Planning permission is a separate question. Work only to the inside of an office usually isn't development, but Building Regulations still apply to it.

## Which fit-out work counts as building work?

Regulation 3 of the Building Regulations 2010 defines building work. On an office fit-out, three parts matter most:

- **Material alterations.** Work that would make the building worse against structure, fire escape and warning, internal fire spread, fire service access, or access and toilets. New partitions that change escape routes are the common one.
- **Controlled services and fittings.** GOV.UK lists fixed air conditioning, heating systems and new bathrooms among the work that can need approval.
- **Underpinning or structure.** Rare in a fit-out, but new openings in walls or floors bring Part A in.

## Is a Cat A or Cat B fit-out different?

The rules are the same; the scope changes which parts apply. A Cat A fit-out typically brings lighting, heating, cooling and ventilation, so the energy and services rules come in. A Cat B fit-out adds partitions, meeting rooms, kitchens and toilets, so escape routes and access matter more.

Our [Cat A and Cat B fit-out](https://www.tatton-projects.co.uk/cat-a-cat-b-fit-out) page explains the split.

## Why can't an office fit-out use a building notice?

Regulation 12(3) says that where the Regulatory Reform (Fire Safety) Order 2005 applies to a building, or will after the work, you must make a full plans application. Offices are workplaces, so the Order applies.

GOV.UK says a full plans decision comes within five weeks, or two months with your consent. Build that into the programme. Alternatively, a registered building control approver can be appointed instead of the council.

## Who signs off the work, and when?

The building control body you chose inspects the work and, when it's satisfied, issues a completion certificate. GOV.UK says that usually comes within eight weeks of completion, as long as the work complies.

If you lease the floor, the landlord will usually want that certificate under the [licence to alter](https://www.tatton-projects.co.uk/blog/licence-to-alter-office-fit-out). Keep it with the electrical certificates and as-built drawings.

## What changes for the fire risk assessment?

Separately from Building Regulations, the Fire Safety Order makes the employer or person in control of the premises responsible for a fire risk assessment. A new layout means that assessment needs reviewing before people move back in.

[Fire safety in office fit-outs](https://www.tatton-projects.co.uk/blog/fire-safety-in-office-fit-outs) goes through compartments, fire doors and escape routes in more detail.

## What does this look like on a live office?

On an occupied office, we re-floored the walkways and built a new communal toilet block with showers, a changing room and an accessible WC, while the building stayed open. New toilets and accessible facilities are exactly the kind of work the access rules cover.

[image:office-walkways-07-cubicles-installed.jpg]
[caption:Occupied office: the new communal toilet block with its cubicle system installed]

Our [Stockport service centre](https://www.tatton-projects.co.uk/work/stockport-service-centre) fit-out, circa £175,000, was delivered in a building that never closed for a day: ninety-plus staffed positions stayed open to the public, with the work phased and done out of hours where needed.

If you're planning a fit-out, send the floor plan and what the space needs to do. More is on our [office fit-out Manchester](https://www.tatton-projects.co.uk/office-fit-out-manchester) page.

## Sources

- [The Building Regulations 2010, regulation 3 (meaning of building work)](https://www.legislation.gov.uk/uksi/2010/2214/regulation/3) and [regulation 12 (full plans where the Fire Safety Order applies)](https://www.legislation.gov.uk/uksi/2010/2214/regulation/12), legislation.gov.uk
- [Building regulations approval](https://www.gov.uk/building-regulations-approval), GOV.UK
- [Fire safety: Approved Document B](https://www.gov.uk/government/publications/fire-safety-approved-document-b), GOV.UK
- [The Regulatory Reform (Fire Safety) Order 2005](https://www.legislation.gov.uk/uksi/2005/1541/contents), legislation.gov.uk`
  },

  {
    slug: "shopfitting-altrincham",
    title: "Shopfitting in Altrincham town centre: which consents does a new shop need?",
    seoTitle: "Shopfitting Altrincham: shopfronts, signs and consents",
    summary: "Fitting out a shop in Altrincham: the town-centre conservation areas, when a new shopfront needs planning, why illuminated signs need advertisement consent there, and how a shopfit runs.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Retail",
    readTime: "5 min",
    image: "",
    featured: false,
    body: `A shop fit-out inside an Altrincham unit needs no planning permission, but the outside often does. Much of the town centre sits in conservation areas, including Old Market Place, George Street, Stamford New Road and Goose Green. There, a new shopfront needs planning permission, and an illuminated sign needs advertisement consent from Trafford Council.

Getting those consents in hand before the shopfitters arrive is what keeps an opening date. This guide sets out what needs what, then how the fit-out itself runs.

## Is your unit in one of Altrincham's conservation areas?

Trafford's conservation area map shows four in Altrincham town centre: Old Market Place, George Street, Stamford New Road and Goose Green. The Downs is just to the south. Trafford's guidance says it seeks to control advertisements and shop signs in conservation areas, and that extensions to shops need an application there.

Check the map with the unit's address before you sign a lease that assumes a particular frontage.

## Does the fit-out inside need planning permission?

No. Work that affects only the inside of a building is not development under the Town and Country Planning Act. Partitions, ceilings, lighting, flooring, counters and display all fall on that side of the line.

The same section is why the outside is different: works that materially affect the external appearance of the building are development. A new shopfront, a different entrance, new glazing or a roller shutter usually needs planning permission, and in a conservation area the design is judged against the street.

## Does a shop sign need advertisement consent?

Signs are controlled by the advertisement regulations, not planning permission. Some signs on business premises have "deemed consent", meaning no application, but the rules tighten in a conservation area:

- **Illuminated signs.** Deemed consent for illuminated signs on business premises does not apply in a conservation area, so an illuminated fascia or projecting sign needs advertisement consent.
- **Non-illuminated signs.** Can have deemed consent, but on a shop only on a wall containing a shop window.

If the building is listed, the sign and any fixing into the fabric may also need listed building consent.

## What does the landlord need to approve?

In a shopping street, the landlord usually wants drawings, a programme, insurance and a method statement before granting a licence for alterations. Some leases also control the shopfront and signage design. [Fitting out a shopping centre unit](https://www.tatton-projects.co.uk/blog/fitting-out-a-shopping-centre-unit) covers the stricter version of these rules.

## How does a shopfit run?

Most shopfits follow the same sequence: hoarding and strip-out, services and structure, partitions and ceilings, then the shopfront, floor, joinery, display and till, with snagging and handover before stock goes in. [Shopfitting from strip-out to trading](https://www.tatton-projects.co.uk/blog/shopfitting-from-strip-out-to-trading) goes through each stage.

The retail shopfits for Calvin Klein and Fossil shown on our work page were delivered by our founder, Dave Groom, before he set up Tatton Projects in 2020. They show the standard of finish a brand expects.

[image:calvin-klein-01-shopfront.jpg]
[caption:Calvin Klein shopfit, delivered by Dave Groom before Tatton Projects was founded in 2020]

## Which Building Regulations apply to a shop?

A shopfit usually involves work covered by the Building Regulations: fire escape and compartmentation under Approved Document B, access and any accessible toilet under Approved Document M, and lighting and controls under Approved Document L. Trafford Building Control, or a registered building control approver, signs it off.

Before trading, whoever controls the shop also needs a fire risk assessment under the Regulatory Reform (Fire Safety) Order 2005.

## What does a shopfit cost?

We don't publish a rate per square foot for shopfitting, because a unit can be anything from a light refresh to a full strip-out with new shopfront and services. We price each one from a written cost plan, with the consents, the landlord's requirements and the programme built in.

## How do you get a price?

Send us the unit's address, the lease plan and the brand's design pack if you have one. You'll get a written cost plan from the person who would run the job. More is on our [builders in Altrincham](https://www.tatton-projects.co.uk/builders-altrincham), [shopfitting](https://www.tatton-projects.co.uk/shopfitting-manchester) and [fit-out contractors in Cheshire](https://www.tatton-projects.co.uk/fit-out-contractors-cheshire) pages.

## Sources

- [Works in a conservation area](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/conservation-areas/works-conservation-area) and [conservation areas](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/conservation-areas), Trafford Council
- [The Town and Country Planning (Control of Advertisements) (England) Regulations 2007, Schedule 3](https://www.legislation.gov.uk/uksi/2007/783/schedule/3), legislation.gov.uk
- [Town and Country Planning Act 1990, section 55](https://www.legislation.gov.uk/ukpga/1990/8/section/55), legislation.gov.uk
- [Fire safety: Approved Document B](https://www.gov.uk/government/publications/fire-safety-approved-document-b), GOV.UK`
  },

  {
    slug: "office-refurbishment-manchester",
    title: "Office refurbishment in Manchester: should you refurbish your office or move?",
    seoTitle: "Office Refurbishment Manchester: Refurb or Move?",
    summary: "Should you refurbish your Manchester office or move? What each costs on our rates, the questions that decide it, MEES, and refurbishing while you stay in.",
    metaDescription: "Office refurbishment in Manchester or a move? What each costs on our 2026 rates, the questions that decide it, MEES, and refurbishing while you stay in.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "6 min",
    image: "images/office-walkways-12-walkway-lvt.jpg",
    featured: false,
    body: `Refurbishing your Manchester office usually costs less than moving if the building's services and size still work for you. A move adds agents' and legal fees, a new fit-out and reinstating the old floor. A refurbishment avoids those but means working around your staff. On our 2026 rates, a standard Cat B refurbishment is £70 to £110 per sq ft.

The right answer depends on the building more than the budget. This guide sets out the questions that decide it, and what each option involves.

## What does an office refurbishment cost in Manchester?

Our published rates for 2026, measured on net internal area and excluding VAT, fees and loose furniture:

- **Cat A refresh:** £45 to £70 per sq ft
- **Standard Cat B:** £70 to £110 per sq ft
- **High-specification Cat B:** £110 to £180 per sq ft and upwards

Refurbishing a floor you're still working in typically adds 10 to 25 per cent, for out-of-hours work, phased handbacks and keeping routes separate. The breakdown of a typical Cat B is in [what an office fit-out costs per square foot](https://www.tatton-projects.co.uk/blog/office-fit-out-cost-per-square-foot-manchester).

## Which questions decide refurbish or move?

Four questions usually settle it:

- **Is the floor the right size?** If headcount or working patterns have changed a lot, no refurbishment fixes a floor that is too big or too small.
- **Can the services take it?** Heating, cooling, power and data are the biggest swing in any refurbishment, and old plant may not take more desks.
- **What does the lease say?** A break date, a renewal or a dilapidations bill changes the sums.
- **Can the business work through it?** Phasing is possible in most offices, but it takes longer.

## Why do the building services matter so much?

On a typical Cat B, mechanical and electrical work is the largest single line, at 30 to 40 per cent of the cost. A floor with recent, well-sized services is a much cheaper refurbishment than one with plant at the end of its life. [Why mechanical and electrical is the biggest line](https://www.tatton-projects.co.uk/blog/office-m-and-e-explained) goes into why.

A survey of the services before you decide is worth far more than it costs. It is the one thing a floor plan can't tell you.

## What does moving cost that refurbishing doesn't?

The move has its own fit-out, at the same rates as above, plus things a refurbishment avoids. Agents' and legal fees on the new lease, furniture and IT moves, and possibly overlapping rent while the new floor is built.

There is the old floor too. Most leases require it to be put back to its original condition, and that dilapidations work is a cost of leaving. [Dilapidations and fit-out](https://www.tatton-projects.co.uk/blog/dilapidations-and-fit-out) explains how it's assessed.

## Does the building's EPC affect the decision?

It can. Since April 2018, a landlord has not been able to grant a new lease of a commercial property that falls below the minimum energy efficiency standard, currently an EPC of E, unless an exemption applies. If you're renewing in a poorly rated building, upgrade works may be coming anyway.

[What EPC E means for letting a building](https://www.tatton-projects.co.uk/blog/mees-epc-changes-what-landlords-need-to-do) covers what landlords need to do.

## Can you refurbish while your staff stay in?

Yes. Most of our commercial work is in occupied buildings. We re-floored the walkways, lobbies and stairs of an occupied office building and built it a new toilet block, showers and bike store, taking floors in sections behind protection and handing them back as they finished.

[image:office-walkways-02-before-walkway.jpg]
[caption:Before: the existing tiled walkway in the occupied office building, ahead of re-flooring]

Our Stockport service centre floor, circa £175,000, was fitted out with ninety-plus staffed positions and the public coming in every day. [How to fit out a building without closing it](https://www.tatton-projects.co.uk/blog/building-around-a-business-that-cannot-close) shows how that's phased.

## What consents does an office refurbishment need?

Internal work alone is not development under the Town and Country Planning Act, so it needs no planning permission. Building Regulations still apply to fire escape and compartmentation, accessible toilets and new lighting and heating.

If you lease the floor, you'll also need the landlord's licence for alterations. Whoever controls the premises must keep the fire risk assessment up to date as the layout changes.

## How do you get a straight answer?

Send us the floor plan, the address and what isn't working. We'll look at the services and give you a written cost plan for refurbishing, which you can set against the cost of a move. More is on our [office fit-out in Manchester](https://www.tatton-projects.co.uk/office-fit-out-manchester), [commercial refurbishment in Manchester](https://www.tatton-projects.co.uk/commercial-refurbishment-manchester), [office fit-out in Altrincham](https://www.tatton-projects.co.uk/office-fit-out-altrincham) and [builders in Manchester](https://www.tatton-projects.co.uk/builders-manchester) pages.

## Sources

- [The Energy Efficiency (Private Rented Property) (England and Wales) Regulations 2015, regulation 27](https://www.legislation.gov.uk/uksi/2015/962/regulation/27), legislation.gov.uk
- [Non-domestic private rented property: minimum energy efficiency standard, landlord guidance](https://www.gov.uk/guidance/non-domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance), GOV.UK
- [Town and Country Planning Act 1990, section 55](https://www.legislation.gov.uk/ukpga/1990/8/section/55), legislation.gov.uk
- [The Regulatory Reform (Fire Safety) Order 2005](https://www.legislation.gov.uk/uksi/2005/1541/contents), legislation.gov.uk`
  },

  {
    slug: "office-fit-out-knutsford",
    title: "Fitting out an office in Knutsford town centre: what changes in a listed or conservation-area building?",
    seoTitle: "Office fit-out Knutsford: listed buildings and consents",
    summary: "Fitting out an office or commercial unit in Knutsford's town-centre conservation area: listed building consent for internal work, signs, Article 4, Building Regulations and our fit-out rates.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "5 min",
    image: "images/stockport-office-04-stair.jpg",
    featured: false,
    body: `In Knutsford town centre, an office fit-out is usually straightforward in a modern building and slower in a historic one. Cheshire East's Knutsford conservation area covers the whole town centre. Internal work needs no planning permission, but a listed building needs listed building consent for internal changes that affect its character, and illuminated signs need advertisement consent.

So the first job is to find out what the building is. The rest of this guide covers what each answer means for the fit-out.

## Is the building listed, or only in the conservation area?

The two are different. A conservation area controls the outside: demolition, the frontage, signs and trees. Listing protects the building itself, inside and out, and Cheshire East's built heritage team deals with both.

A building can be in the conservation area without being listed. Check the listing before you sign a lease that assumes you can move walls.

## What needs listed building consent inside?

Any alteration that would affect a listed building's character as a building of special architectural or historic interest needs consent. On an office fit-out, that can include:

- Removing or moving partitions, especially original walls
- Suspended ceilings that cut across cornices or windows
- New service runs chased into walls or floors
- Replacing doors, or upgrading them to fire doors
- Fixing signs or equipment into historic fabric

Consent comes before the work. Working without it is a criminal offence, so it belongs in the programme from the start.

## How do you meet fire and access rules in a historic building?

The Building Regulations still apply: escape routes and fire separation under Approved Document B, access under Approved Document M. In a listed building the usual answers, new fire doors or a lift, may harm the character, so the fire strategy has to be designed with the heritage consent in mind.

That is a conversation between the fire engineer, the heritage officer and Building Control, and it is best held before the design is fixed. [Fire safety in office fit-outs](https://www.tatton-projects.co.uk/blog/fire-safety-in-office-fit-outs) covers the standard approach.

## Do signs and the frontage need consent?

Yes, often. The deemed consent for illuminated signs on business premises does not apply in a conservation area, so an illuminated sign in Knutsford town centre needs advertisement consent. Changes that materially affect the outside, such as new windows or an entrance, need planning permission.

Cheshire East says planning applications in a conservation area must be full applications, not outline, and need a heritage statement.

## Does the St John's Article 4 direction affect offices?

Not directly. St John's is one of Knutsford's conservation areas with an Article 4(2) direction, but Cheshire East says these directions apply only to houses, not to flats or commercial property. For an office, the conservation area and listing rules above are what matter.

## What does an office fit-out in Knutsford cost?

Our published 2026 rates are £45 to £70 per sq ft for Cat A, £70 to £110 for a standard Cat B and £110 to £180 and upwards for a high-specification Cat B, excluding VAT, fees and furniture, on our [cost guide](https://www.tatton-projects.co.uk/costs). A listed building adds design and consent time, and sometimes cost, which we price as it is found.

For scale, our compact, high-specification office in Stockport, with a frameless glass boardroom and a double-height stair, was circa £125,000.

[image:stockport-office-02-boardroom-2.jpg]
[caption:Stockport: the boardroom behind frameless glass, facing the street]

## How do you get started?

Send us the address, the lease plan and what the office needs to do. We'll check the building's status with you and give you a written cost plan from the person who would run the job. More is on our [builders in Knutsford](https://www.tatton-projects.co.uk/builders-knutsford), [fit-out contractors in Cheshire](https://www.tatton-projects.co.uk/fit-out-contractors-cheshire) and [office fit-out in Altrincham](https://www.tatton-projects.co.uk/office-fit-out-altrincham) pages, and the rates are broken down in [office fit-out cost in Manchester](https://www.tatton-projects.co.uk/blog/office-fit-out-cost-per-square-foot-manchester).

## Sources

- [Conservation areas](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/conservation-areas/conservation_areas.aspx), Cheshire East Council
- [Conservation Areas: Article 4(2) Direction](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/controls_in_conservation_areas/article_4_directions/article-4-directions-controls-in-conservation-areas.aspx), Cheshire East Council
- [Planning (Listed Buildings and Conservation Areas) Act 1990, section 7](https://www.legislation.gov.uk/ukpga/1990/9/section/7), legislation.gov.uk
- [The Town and Country Planning (Control of Advertisements) (England) Regulations 2007, Schedule 3](https://www.legislation.gov.uk/uksi/2007/783/schedule/3), legislation.gov.uk`
  },

  {
    slug: "new-build-house-mobberley",
    title: "Building a new house in Mobberley: what do you need to check before you buy or knock down?",
    seoTitle: "New Homes in Mobberley: Building Your Own",
    summary: "Building or replacing a house in Mobberley: the conservation area, the emerging neighbourhood plan, demolition consent, trees, our published new build rates and our nearby Knutsford build.",
    metaDescription: "Building a new home in Mobberley: the conservation area, Cheshire East policy, the neighbourhood plan, trees, and 2026 build costs from £2,000/sq m.",
    date: "2026-11-16",
    updated: "2026-12-11",
    author: "Dave Groom",
    category: "New build",
    readTime: "5 min",
    image: "images/knutsford-05-complete.jpg",
    featured: false,
    faqTitle: "New homes in Mobberley: questions",
    faqs: [
      ["Can I build a new home in Mobberley?", "Often, but check four things first: whether the plot is in the Mobberley conservation area, what Cheshire East's planning policies and policies map say about the site, how the emerging Mobberley neighbourhood plan treats it, and which trees are protected."],
      ["Is Mobberley in a conservation area?", "Part of it. Cheshire East has a Mobberley conservation area with its own appraisal. Inside it, the design, the materials and the effect on the street carry more weight, demolition generally needs permission, and you must give six weeks' notice before work on unprotected trees."],
      ["What is the Mobberley neighbourhood plan?", "Mobberley Parish Council is preparing one. Cheshire East designated the neighbourhood area on 8 November 2021, and the draft plan went out for pre-submission consultation from March to May 2024. Once made, it forms part of the planning policy for the parish."],
      ["What does a new house in Mobberley cost to build?", "On our 2026 rates per square metre of finished floor, excluding VAT, land, fees, demolition and abnormals: £2,000 to £2,600 at a good standard, £2,600 to £3,800 at high specification, and £3,800 to £5,500 and upwards for exceptional finishes."]
    ],
    body: `Before building a new house in Mobberley, check four things: whether the plot is in the Mobberley conservation area, what Cheshire East's planning policies say about the site, how the emerging Mobberley neighbourhood plan treats it, and which trees are protected. On our 2026 rates, a well-built new house costs £2,000 to £2,600 per square metre.

This guide is for both kinds of project: replacing an existing house on a good plot, or building a single home on land a family already owns. Both need full planning permission from Cheshire East.

## Is the plot in the Mobberley conservation area?

Cheshire East has a Mobberley conservation area with its own appraisal, which describes what gives the area its character. If the plot is inside it, the design, the materials and the effect on the street all carry more weight.

Knocking down a building in a conservation area also needs planning permission for "relevant demolition", which Cheshire East handles on its own application form. It is free, but it has to be in hand before demolition starts.

## What is the Mobberley neighbourhood plan?

Mobberley Parish Council is preparing a neighbourhood plan. Cheshire East designated the neighbourhood area on 8 November 2021, and the draft plan went out for pre-submission consultation from March to May 2024. Once a neighbourhood plan is made, it becomes part of the development plan used to decide applications.

Read the latest draft before you design, because its policies on design and housing may well be applied to your scheme.

## What about the Green Belt and the policies map?

Parts of Cheshire East are Green Belt, where national policy restricts new building. Whether your plot is in it is a question for the council's policies map, not a guess, and it changes what a replacement house can be.

[Replacement dwellings](https://www.tatton-projects.co.uk/blog/replacement-dwellings-cheshire) explains how a knock-down and rebuild is usually assessed.

## Which trees are protected?

In a conservation area, any tree not covered by a preservation order is still protected: you must give the council six weeks' notice before cutting or felling it. Trees with preservation orders need consent. Mature trees also shape where a house and its foundations can go.

[image:knutsford-01-plot.jpg]
[caption:Knutsford: the plot before anything was built]

## What did our nearby Knutsford new build involve?

A few miles away, we took an empty plot in Knutsford to a finished family home for circa £400,000 (more on our [builders in Knutsford](/builders-knutsford) page). That covered groundworks, substructure and drainage, the structural frame, brick and flint elevations, a slate roof, first and second fix, the kitchen, bathrooms and joinery, landscaping, and Building Control and warranty sign-off.

[From empty plot to keys](https://www.tatton-projects.co.uk/blog/new-build-construction-stages) walks through those stages.

## What does a new house in Mobberley cost to build?

Our published rates for 2026, per square metre of finished floor, excluding VAT, land, professional fees, demolition and abnormals:

- **Good standard:** £2,000 to £2,600
- **High specification:** £2,600 to £3,800
- **Exceptional finishes:** £3,800 to £5,500 and upwards

A 250 sq m house at high specification is roughly £650,000 to £950,000 to build. [What it costs to build a house in Cheshire](https://www.tatton-projects.co.uk/blog/cost-to-build-a-house-cheshire) has the detail.

## How do you start?

Before you buy a plot or commission drawings, send us the address and what you'd like to build. We'll tell you honestly what we think is likely and what it would cost. More is on our [builders in Mobberley](https://www.tatton-projects.co.uk/builders-mobberley) and [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) pages.

## Sources

- [Conservation areas](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/conservation-areas/conservation_areas.aspx) and [conservation area appraisals](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/conservation_areas_appraisals/conservation_areas_appraisals.aspx), Cheshire East Council
- [Mobberley Neighbourhood Plan](https://www.cheshireeast.gov.uk/planning/neighbourhood-plans/neighbourhood-plans-g-m/mobberley-neighbourhood-plan.aspx), Cheshire East Council
- [Town and Country Planning Act 1990, section 211](https://www.legislation.gov.uk/ukpga/1990/8/section/211), legislation.gov.uk`
  },

  {
    slug: "kitchen-extension-hale",
    title: "Kitchen extension in Hale: will it need planning permission, and what does it involve?",
    seoTitle: "House Extension Hale & Hale Barns: Planning",
    summary: "Kitchen extensions in Hale: what permitted development allows, what changes in the Hale Station, South Hale and Ashley Heath conservation areas, side returns, glazing and cost.",
    metaDescription: "House and kitchen extensions in Hale and Hale Barns: permitted development limits, the conservation areas, and 2026 costs of £2,400–£3,600/sq m.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Extensions",
    readTime: "6 min",
    image: "images/didsbury-kitchen-05-glazed-roof.jpg",
    featured: false,
    body: `Most kitchen extensions in Hale need either planning permission or a check that they fall within permitted development. A single-storey rear extension of up to 3 m on a semi, or 4 m on a detached house, is usually permitted. Hale Station, South Hale and Ashley Heath are conservation areas, though, and there a side-return infill needs an application.

Which of those applies to your house decides the drawings, the programme and how early a builder can price the job. This guide goes through it in the order we check it on a first visit.

## Is your house in one of Hale's conservation areas?

Trafford Council's conservation area map shows three in and around Hale: Hale Station, South Hale and Ashley Heath. Bowdon, The Devisdale and The Downs sit just to the west (see [builders in Bowdon](/builders-bowdon)). Check the map before anyone draws anything, because it changes what you can build without an application.

Trafford's own guidance lists house extensions among the changes that need a planning application in a conservation area. The national rules, set out below, are more specific about which extensions that means.

## What can you build without planning permission in Hale?

Outside a conservation area, a single-storey rear extension is permitted development under Class A of the General Permitted Development Order, within these limits:

- **Depth.** No more than 3 m beyond the original rear wall on a semi or terrace, or 4 m on a detached house.
- **Height.** No more than 4 m high, and no higher than 3 m at the eaves if it is within 2 m of a boundary.
- **Garden.** Extensions and outbuildings together can cover no more than half the land around the original house.
- **Materials.** Similar in appearance to the existing house.

Up to 6 m on a semi, or 8 m on a detached house, is possible through prior approval. Trafford notifies your neighbours, who get at least 21 days to comment, and you can't start until the council has answered or 42 days have passed.

## What changes inside a conservation area?

Conservation areas are "article 2(3) land" in the Order, and on that land Class A does not cover:

- An extension beyond a side wall of the original house, which is what a side-return infill is
- Any extension of more than one storey beyond the rear wall
- Cladding in render, stone, timber, tiles or plastic
- The larger 6 m and 8 m extensions through prior approval

A single-storey rear extension within the 3 m and 4 m limits can still be permitted in principle. Given what Trafford's guidance says, it is worth asking the council or applying for a lawful development certificate before relying on it.

## Side return or full width: which suits a Hale house?

Many of the Victorian and Edwardian semis and terraces near Hale village have a narrow back addition with a strip of yard beside it. Infilling that strip gives the kitchen its width; extending across the back as well, a wraparound, gives it depth too.

Both mean steel. The back wall and the side wall of the back addition usually come out, and an engineer designs the beams and what they bear on. [Removing a load-bearing wall](https://www.tatton-projects.co.uk/blog/removing-a-load-bearing-wall) covers who does what.

## Should a Hale kitchen extension have a glazed roof?

A side return is narrow and often overshadowed by next door, so most of its light has to come from above. A glazed roof gives the most; a run of rooflights costs less and is easier to keep warm and shaded. The trade-offs are in [glazed roof or rooflights](https://www.tatton-projects.co.uk/blog/glazed-roof-or-rooflights-kitchen-extension).

[image:didsbury-kitchen-05-glazed-roof.jpg]
[caption:Didsbury, Manchester: the glazed roof running the length of a kitchen extension, over the island and dining end]

## What about trees, drains and the neighbours?

Three things catch Hale projects out:

- **Trees.** In a conservation area, you must give Trafford six weeks' notice before working on any tree more than 7.5 cm across at 1.5 m above the ground. Foundations near a tree may need its roots protecting too.
- **Drains.** A public sewer under the back of the house usually needs a [build-over agreement](https://www.tatton-projects.co.uk/blog/build-over-agreement-explained).
- **The party wall.** On a semi or terrace, foundations near the boundary usually need notice under the [Party Wall Act](https://www.tatton-projects.co.uk/blog/party-wall-act-explained).

## What does a kitchen extension in Hale cost?

Our published rate for an extension is £2,400 to £3,600 per square metre of new floor area, before VAT and fees, on our [cost guide](https://www.tatton-projects.co.uk/costs). The kitchen itself, and how much of the existing house is remodelled, sit on top of that.

The two Didsbury kitchen extensions on our work page, at circa £120,000 and circa £160,000 with the kitchens fitted, are the closest finished match to a Hale side return or wraparound. [What a kitchen extension costs](https://www.tatton-projects.co.uk/blog/kitchen-extension-cost-manchester) explains the difference between them.

## How do you get started?

Check the conservation area map, then send us the address, some photos and what you want the kitchen to do. We'll tell you which planning route applies and give you a written cost plan from the person who would run the job. More is on our [builders in Hale](https://www.tatton-projects.co.uk/builders-hale), [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) and [kitchen refurbishment in Altrincham](https://www.tatton-projects.co.uk/house-renovations-altrincham) pages.

## Sources

- [The Town and Country Planning (General Permitted Development) (England) Order 2015, Schedule 2, Part 1](https://www.legislation.gov.uk/uksi/2015/596/schedule/2/part/1), legislation.gov.uk
- [Article 2(3) land, Schedule 1, Part 1](https://www.legislation.gov.uk/uksi/2015/596/schedule/1/part/1), legislation.gov.uk
- [Conservation areas](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/conservation-areas) and [works in a conservation area](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/conservation-areas/works-conservation-area), Trafford Council
- [Trees in conservation areas](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/tree-preservation-orders-tpos/trees-conservation-areas), Trafford Council`
  },

  {
    slug: "loft-conversion-sale",
    title: "Loft conversion in Sale: what can a 1930s semi's roof take?",
    seoTitle: "Loft conversion Sale: hip-to-gable, dormers and planning",
    summary: "Loft conversions on Sale's 1930s semis: why most need a hip-to-gable and dormer, the 50 cubic metre permitted development limit, conservation areas in Sale, and Building Regulations.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Advice",
    readTime: "5 min",
    image: "images/didsbury-10-landing.jpg",
    featured: false,
    body: `Most 1930s semis in Sale can take a loft conversion, usually a hip-to-gable with a rear dormer, because the hipped roof leaves little usable space on its own. Up to 50 cubic metres of extra roof space is normally permitted development. That does not apply in Sale's conservation areas, such as Ashton upon Mersey and Brogden Grove.

The rest of this guide is the detail: why the roof shape matters so much, what the permitted development limits really say, and what Building Control will want to see.

## Why do Sale semis usually need a hip-to-gable?

A typical interwar semi in Sale has a hipped roof: the side of the roof slopes back as well as the front and rear. That sloping side takes most of the head height out of the loft, so a dormer at the back on its own often leaves a room that is narrow at both ends.

A hip-to-gable builds the side slope up into a vertical gable wall, then a dormer goes across the rear slope. Together they turn the loft into a full-height room, usually a bedroom with an en suite. Head height still decides it: about 2.2 m from the top of the ceiling joists to the ridge is the practical minimum.

## How much can you add without planning permission?

Under Class B of the General Permitted Development Order, a loft conversion on a house is permitted development if:

- The extra roof space is no more than 50 cubic metres on a semi or detached house, or 40 on a terrace
- Nothing goes higher than the existing ridge
- Nothing projects beyond the front roof slope where it faces a road
- The materials look similar to the existing house
- There is no balcony, veranda or raised platform

A dormer must sit, as far as practicable, at least 0.2 m back from the eaves, although a hip-to-gable is exempt from that rule. Any window in a side wall or side roof slope must be obscure-glazed and fixed shut below 1.7 m above the floor.

## Which Sale houses need a planning application?

Class B does not apply on article 2(3) land, which includes conservation areas. Trafford's conservation area map shows two in Sale, Ashton upon Mersey and Brogden Grove, so a dormer or hip-to-gable there needs planning permission.

Trafford also lists Clematis Cottage on Rutland Lane in Sale under an Article 4 direction, which covers that one property, not the streets around it. Flats need an application too. If you are unsure, a lawful development certificate from Trafford proves the conversion was lawful when you come to sell.

## What does Building Control look at in a Sale loft?

Every loft conversion needs Building Regulations approval. The main points are new floor joists and steels, a protected stair down to the front door with fire doors off it, mains-wired interlinked smoke alarms, an escape window and an insulated roof. We go through each in [loft conversion in Altrincham](https://www.tatton-projects.co.uk/blog/loft-conversion-altrincham), and the rules are the same in Sale.

On a semi, the stair usually decides the layout. It has to land over the existing stair with enough headroom, and a badly placed stair can cost you a bedroom below.

## Does the neighbour need to know?

Yes, on a semi. The new steels usually bear on the wall you share with next door, and building the gable often means working on the party wall too. That is work under the Party Wall Act, with notice at least two months before it starts. [The Party Wall Act explained](https://www.tatton-projects.co.uk/blog/party-wall-act-explained) sets out the notices.

## Is a loft on its own the right size of job for us?

We take on projects from around £100,000. A loft conversion on its own can come in under that, and it often makes most sense as part of a wider plan for the house, with the rewiring, heating or a rear extension done at the same time. If the loft is all you need, ask anyway and we'll say honestly whether we're the right firm for it.

## How is a loft conversion priced?

We don't publish a rate for a loft on its own, because a rooflight conversion and a hip-to-gable with a full-width dormer are different jobs. When a loft is part of a wider refurbishment, our published rate is £1,400 to £2,800 per square metre, before VAT and fees, on our [cost guide](https://www.tatton-projects.co.uk/costs).

[image:didsbury-10-landing.jpg]
[caption:Didsbury, Manchester: a new oak handrail and painted spindles run through every landing of the house]

## How do you get a real answer?

Measure the head height in the loft if you can, then send us the address and some photos. We'll check the roof structure and tell you what will fit before you pay for drawings. More on our work in the town is on our [builders in Sale](https://www.tatton-projects.co.uk/builders-sale) page, next door in [builders in Urmston](https://www.tatton-projects.co.uk/builders-urmston), and whole-house projects on [house renovations in Altrincham](https://www.tatton-projects.co.uk/house-renovations-altrincham).

## Sources

- [The Town and Country Planning (General Permitted Development) (England) Order 2015, Schedule 2, Part 1, Class B](https://www.legislation.gov.uk/uksi/2015/596/schedule/2/part/1), legislation.gov.uk
- [Loft conversion: planning permission](https://www.planningportal.co.uk/permission/common-projects/loft-conversion/planning-permission/), Planning Portal
- [Conservation areas](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/conservation-areas), Trafford Council
- [Article 4 Directions: heritage](https://www.trafford.gov.uk/planning-and-building-control/planning-support-and-information/article-4-directions/article-4-directions-heritage), Trafford Council`
  },

  {
    slug: "house-extension-urmston",
    title: "House extension in Urmston: permitted development, prior approval or full planning?",
    seoTitle: "House extension Urmston: which planning route applies",
    summary: "Extending a house in Urmston or Flixton: the three planning routes, how Trafford's prior approval works, the Flixton conservation area and Article 4 directions, and what extensions cost.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Extensions",
    readTime: "6 min",
    image: "images/didsbury-02-kitchen-garden.jpg",
    featured: false,
    body: `Most extensions to Urmston's 1930s semis take one of three routes: a single-storey rear extension of up to 3 m under permitted development, up to 6 m through Trafford's prior approval process, or a full planning application for anything bigger, two-storey or in the Flixton conservation area. Which route applies decides the programme.

This guide explains each route, how long it takes, and what Urmston houses tend to need once the back wall comes out.

## Which planning route does your extension take?

For a semi-detached or terraced house, the national rules sort most rear extensions like this:

- **Permitted development.** A single storey, up to 3 m beyond the original rear wall and no more than 4 m high. No application, though a lawful development certificate is worth having.
- **Prior approval.** A single storey of more than 3 m and up to 6 m. Trafford checks the effect on the neighbours.
- **Planning permission.** Anything beyond those limits, most two-storey extensions, and anything in a conservation area that the rules don't cover.

On a detached house the first two limits are 4 m and 8 m. "Original" means the house as first built, so an earlier extension counts towards the limit.

## How does prior approval work in Trafford?

You send Trafford a description of the extension with its depth, height and eaves height, a plan, and the addresses of the houses next door. The council writes to those neighbours, who get at least 21 days to comment.

Trafford considers the effect on light and privacy next door, and can refuse. You can't start until it confirms prior approval isn't needed, grants it, or 42 days pass without a decision. Build those six weeks into the programme before you book anyone.

## What about a two-storey or side extension?

A two-storey rear extension can be permitted development if it goes no more than 3 m beyond the rear wall and stays at least 7 m from the back boundary. Its roof pitch should match the house, and side-facing upstairs windows must be obscure-glazed. On most Urmston gardens the 7 m rule is the one that bites.

A side extension can be permitted if it is single storey, no more than 4 m high and no wider than half the original house. Anything forward of the front wall needs planning. Our [single or two-storey extension](https://www.tatton-projects.co.uk/blog/single-or-two-storey-extension) guide covers the design side.

## Is Urmston covered by Article 4 directions?

Hardly at all. Trafford lists two Article 4 directions in Urmston: Chesham House at 101 Church Road and Jawbone Cottage at 273 Davyhulme Road. Each covers that building, so for most Urmston houses the normal permitted development rules apply.

Flixton is different. Trafford's conservation area map shows a Flixton conservation area, and on that land side extensions, two-storey rear extensions, cladding and the larger prior approval extensions all need a planning application.

## What does a 1930s Urmston semi need once it's opened up?

Opening the back of the house into a kitchen and living space almost always means a steel beam where the rear wall was, and often a second where an internal wall comes out. A structural engineer designs them and Building Control inspects them.

The other common finds are a drain run under the extension, a party wall with next door that needs notice, and wiring and heating that are due anyway. [Extending a 1930s house](https://www.tatton-projects.co.uk/blog/extending-a-1930s-house) goes through what tends to turn up.

[image:didsbury-02-kitchen-garden.jpg]
[caption:Didsbury, Manchester: a kitchen opened to the garden through minimal-frame sliders]

## What does an extension in Urmston cost?

Our published rate for an extension is £2,400 to £3,600 per square metre of finished floor area, before VAT and fees, on our [cost guide](https://www.tatton-projects.co.uk/costs). The finished Didsbury kitchen extensions on our work page came in at circa £120,000 and circa £160,000, kitchens included.

We take on projects from around £100,000. For a single steel or a knock-through on its own, our sister company The Load Bearing Company is the right call.

## Can you stay at home while it's built?

Usually, yes, for a rear extension. Plan a temporary kitchen and expect short shutdowns of water and power when the services are connected. [Living at home during an extension](https://www.tatton-projects.co.uk/blog/living-at-home-during-an-extension) has the practical side.

## How do you start?

Work out which route you're on, then send us the drawings, or the address and a sketch. You'll get a written cost plan from the person who would run the job. More is on our [builders in Urmston](https://www.tatton-projects.co.uk/builders-urmston) and [extension builders in Manchester](https://www.tatton-projects.co.uk/extension-builders-manchester) pages.

## Sources

- [The Town and Country Planning (General Permitted Development) (England) Order 2015, Schedule 2, Part 1, Class A](https://www.legislation.gov.uk/uksi/2015/596/schedule/2/part/1), legislation.gov.uk
- [Permitted development rights for householders: technical guidance](https://www.gov.uk/government/publications/permitted-development-rights-for-householders-technical-guidance), GOV.UK
- [Article 4 Directions: heritage](https://www.trafford.gov.uk/planning-and-building-control/planning-support-and-information/article-4-directions/article-4-directions-heritage), Trafford Council
- [Extensions: planning permission](https://www.planningportal.co.uk/permission/common-projects/extensions/planning-permission/), Planning Portal`
  },

  {
    slug: "house-renovation-knutsford",
    title: "Renovating a house in Knutsford: which consents do you need, and what does it cost?",
    seoTitle: "Home Renovation Knutsford: Consents and Costs",
    summary: "Renovating a house in Knutsford: the town's conservation areas, the St John's Article 4 direction, when internal work needs consent, renovate or replace, and our published refurbishment rates.",
    metaDescription: "Renovating a home in Knutsford: the conservation areas, the St John's Article 4 direction, when internal work needs consent, and renovate or replace.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Advice",
    readTime: "6 min",
    image: "images/wilmslow-02-during.jpg",
    featured: false,
    body: `Renovating a house in Knutsford usually starts with one question: is it in a conservation area? Cheshire East says the Knutsford conservation area covers the whole town centre, and there are separate ones at Legh Road, Cross Town, Heathfield Square and St John's. Internal work rarely needs planning permission. External changes, demolition and listed buildings often do.

After that, a renovation here is priced and run like anywhere else. This guide covers the consents first, then the building work and the cost.

## Which Knutsford conservation area is your house in?

Cheshire East publishes appraisals for five conservation areas in the town: Knutsford, Legh Road, Cross Town, Heathfield Square and St John's. The council's map shows the boundaries.

Being in one doesn't stop a renovation. It means a smaller allowance for extensions without planning, applications for dormers, cladding and front-facing changes, and a heritage statement with any application.

## What does the St John's Article 4 direction mean?

St John's is one of the Cheshire East conservation areas with an Article 4(2) direction, confirmed in 1995, and the council publishes the list of affected addresses. On those houses, changes that would normally be permitted need planning permission.

Cheshire East says these directions generally apply to elevations facing a road and can cover windows, doors, roofs, chimneys, porches and boundary walls. Repairs, like-for-like replacement and work already done are not affected, but new front windows or doors in a different style or material are.

## What can you do inside without permission?

Work that affects only the inside of a building is not "development" under the Town and Country Planning Act, so it needs no planning permission, conservation area or not. That covers most of a renovation: new kitchens and bathrooms, rewiring, heating, plastering and moving non-structural walls.

Two exceptions matter. A listed building needs listed building consent for any alteration that affects its character, inside or out. And Building Regulations apply whatever planning says: structure, new circuits, drainage and replacement windows all need approval or a registered installer.

## What turns up in an older Knutsford house?

Every old house is different, but a renovation here usually finds some of these once the plaster comes off:

- Wiring and pipework from several decades, patched rather than replaced
- Earlier openings made without proper support
- Floors patched and out of level
- Roofs and chimneys that need more than a repair

None of these stops a job. They're the reason a budget carries a contingency, and why a price given without opening anything up is a guess.

## Should you renovate, or replace the house?

On some Knutsford plots the better answer is a new house. That needs planning permission from Cheshire East, and in a conservation area demolition and the new design are judged against the street. [Replacement dwellings in Cheshire](https://www.tatton-projects.co.uk/blog/replacement-dwellings-cheshire) sets out how that is weighed up.

Our own Knutsford job was a new build: an empty plot taken to a finished brick and flint family home for circa £400,000, from groundworks to Building Control and warranty sign-off.

[image:knutsford-06-front.jpg]
[caption:Knutsford: the finished new build, brick and flint under a slate roof]

## What does a renovation in Knutsford cost?

Our published rate for a whole-house refurbishment is £1,400 to £2,800 per square metre, before VAT and fees, depending on how far back the house goes and the finish. On that basis a 200 sq m house refurbished to a high standard is roughly £300,000 to £500,000.

The closest finished example on our work page is in Wilmslow: a 1930s detached taken back to brick, extended front and rear and fully re-serviced for circa £375,000. The full rates are on our [cost guide](https://www.tatton-projects.co.uk/costs).

## Can you live in the house during it?

For a full back-to-brick renovation, most clients move out, because the house has no services for a period and every room is a work area. For a phased renovation you can often stay. We'll say which yours is at the first visit.

## How do you get a price?

Check the conservation area map and whether the house is listed, then send us the address and photos. We'll visit and give you a written cost plan from the person who would run the job. More is on our [builders in Knutsford](https://www.tatton-projects.co.uk/builders-knutsford) and [house renovations](https://www.tatton-projects.co.uk/house-renovations-altrincham) pages.

## Sources

- [Conservation areas](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/conservation-areas/conservation_areas.aspx) and [conservation area appraisals](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/conservation_areas_appraisals/conservation_areas_appraisals.aspx), Cheshire East Council
- [Local Article 4(2) information](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/controls_in_conservation_areas/article_4_directions/local_article_42_information.aspx), Cheshire East Council
- [Town and Country Planning Act 1990, section 55](https://www.legislation.gov.uk/ukpga/1990/8/section/55), legislation.gov.uk
- [Planning (Listed Buildings and Conservation Areas) Act 1990, section 7](https://www.legislation.gov.uk/ukpga/1990/9/section/7), legislation.gov.uk`
  },

  {
    slug: "kitchen-refurbishment-wilmslow",
    title: "Kitchen refurbishment in Wilmslow: what changes when you open up the back of a 1930s house?",
    seoTitle: "Kitchen refurbishment Wilmslow: remodelling a 1930s house",
    summary: "Refurbishing a kitchen in a 1930s Wilmslow house: when it becomes a remodel, what Building Regulations cover, planning in Wilmslow's conservation areas, and what moves the cost.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Advice",
    readTime: "5 min",
    image: "images/wilmslow-05-rear-after.jpg",
    featured: false,
    body: `In a 1930s Wilmslow house, a kitchen refurbishment usually turns into a remodel: the kitchen, dining room and back room are joined into one space. That means a steel, new services and new doors to the garden. It needs Building Regulations approval but rarely planning permission, unless the outside changes or the house is listed or in a conservation area.

Our Wilmslow house on the work page is that job, so this guide uses it as the example.

## What did the kitchen in our Wilmslow house involve?

The house was a tired 1930s detached, dark and cut up inside. As part of a circa £375,000 extension and refurbishment, we opened the ground floor into a single kitchen and living space, added a full-width rear extension with bi-folds onto a new terrace, and re-serviced the whole house.

The kitchen was one line in that job, not the whole of it. That is common in Wilmslow, where the kitchen is usually the reason a bigger project starts.

[image:wilmslow-06-kitchen.jpg]
[caption:Wilmslow: the open-plan kitchen and living space, opened to the garden]

## Should the kitchen stay where it is, or move to the back?

In many 1930s layouts the kitchen is a small room at the side or back, with a separate dining room next to it. Leaving it there and refitting it is the cheapest option. Moving it into the back room, facing the garden, is usually what people actually want.

Moving it means new waste and supply routes, and the fall a waste pipe needs decides where a sink or island can go. It is worth settling the layout with the services in mind before anyone chooses units.

## Which parts need Building Regulations approval?

Planning and Building Regulations are separate. A kitchen remodel touches several parts of the Building Regulations:

- **Structure.** Removing a load-bearing wall needs an engineer's design and approval.
- **Electrics.** New circuits, such as a hob or oven supply, are notifiable work, signed off by a registered electrician or Building Control.
- **Gas.** Any change to a gas supply must be done by a Gas Safe registered engineer.
- **Ventilation.** A kitchen needs mechanical extract to the standard in Approved Document F.
- **New windows and doors.** These need approval or a registered installer.

In Wilmslow that approval comes from Cheshire East Building Control or a registered building control approver. [Removing a load-bearing wall](https://www.tatton-projects.co.uk/blog/removing-a-load-bearing-wall) covers the structural side.

## Does a kitchen refurbishment in Wilmslow need planning permission?

Internal work is not development under planning law, so a refurbishment inside the house doesn't need planning permission. New doors in the back wall and an extension may, depending on size and location.

Cheshire East has four conservation areas in and around Wilmslow: Hawthorn Lane, Highfield, St Bartholomew's and Styal. In those, the extension allowance without planning is smaller. A listed house needs listed building consent for internal work that affects its character, kitchens included.

## What turns up in a 1930s kitchen?

These houses are well built, but most have been altered more than once. The usual finds:

- **Floor levels.** Timber floors in the front rooms and a later concrete floor in the kitchen, at different heights. One continuous floor means levelling the lot.
- **Chimney breasts.** Often in the back room, sometimes removed downstairs and left above.
- **Wiring.** Usually due for replacement if the walls are open.

[Extending a 1930s house](https://www.tatton-projects.co.uk/blog/extending-a-1930s-house) has more on how these houses were built.

## What does it cost?

We don't publish a rate for a kitchen on its own, because the kitchen itself can be anything from supplied units to bespoke joinery. Our published rates for the work around it are £1,400 to £2,800 per square metre for refurbishment and £2,400 to £3,600 per square metre for extension, before VAT and fees, on our [cost guide](https://www.tatton-projects.co.uk/costs).

The lines that move the price most are the structure, moving the wet services, the floor and the glazing, not the units.

## How do you get a price?

Send us the address, photos and what you want from the kitchen. We'll look at the structure and the services and give you a written cost plan from the person who would run the job. More is on our [builders in Wilmslow](https://www.tatton-projects.co.uk/builders-wilmslow) and [house renovations](https://www.tatton-projects.co.uk/house-renovations-altrincham) pages.

## Sources

- [Electrical safety: Approved Document P](https://www.gov.uk/government/publications/electrical-safety-approved-document-p), GOV.UK
- [Ventilation: Approved Document F](https://www.gov.uk/government/publications/ventilation-approved-document-f), GOV.UK
- [Town and Country Planning Act 1990, section 55](https://www.legislation.gov.uk/ukpga/1990/8/section/55), legislation.gov.uk
- [Conservation area appraisals](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/conservation_areas_appraisals/conservation_areas_appraisals.aspx), Cheshire East Council`
  },

  {
    slug: "house-extension-alderley-edge",
    title: "House extension in Alderley Edge: how big can you build on a large plot?",
    seoTitle: "House Extension Alderley Edge: Planning, Cost",
    summary: "Extending a detached house in Alderley Edge: the 4 m and 8 m permitted development limits, two-storey and side extensions, the four Alderley Edge conservation areas, trees and cost.",
    metaDescription: "House extensions in Alderley Edge: the 4 m and 8 m permitted development limits, the four conservation areas, and 2026 costs of £2,400–£3,600/sq m.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Extensions",
    readTime: "6 min",
    image: "images/wilmslow-04-front-after.jpg",
    featured: false,
    body: `On a detached house in Alderley Edge, a single-storey rear extension of up to 4 m is usually permitted development, and up to 8 m through prior approval, as long as extensions cover no more than half the garden. The four Alderley Edge conservation areas change that: there, side and two-storey extensions need planning permission and a heritage statement.

Big plots tempt big extensions, and the limits are easy to misread. This guide sets them out, then covers the trees, the design choice and the cost.

## Which Alderley Edge conservation areas are there?

Cheshire East lists four conservation areas in the village: Alderley Edge, Davey Lane, Elm Grove and Trafford Road, each with its own appraisal. Nether Alderley, to the south, has one too. The council's map shows the boundaries, and it is the first thing to check.

## What can a detached house add without planning permission?

Outside a conservation area, Class A of the General Permitted Development Order allows these on a detached house:

- **Single-storey rear.** Up to 4 m beyond the original rear wall, or up to 8 m through prior approval, and no more than 4 m high.
- **Two-storey rear.** Up to 3 m beyond the rear wall, and at least 7 m from the back boundary.
- **Side.** Single storey, no more than 4 m high and no wider than half the original house.
- **Near a boundary.** Eaves no higher than 3 m within 2 m of it.

Nothing can go forward of the front wall, and extensions and outbuildings together can cover no more than half the land around the original house. On a large Alderley Edge plot, the 50 per cent rule rarely bites; the depth limits usually do.

## What changes in a conservation area?

Conservation areas are "article 2(3) land", and there Class A does not allow side extensions, two-storey rear extensions, cladding or the larger extensions through prior approval. Cheshire East says the size of extension allowed without planning permission is smaller than elsewhere.

When an application is needed, the council expects good design in sympathetic materials, a heritage statement, and a full rather than outline application. That is more design work up front, which is why an architect usually earns their fee here.

## What about the trees?

Alderley Edge is a well-treed place, and that matters to an extension. In a conservation area, any tree not covered by a preservation order is still protected: you must give the council six weeks' notice before cutting or felling it.

Trees also shape the foundations. Roots near the footprint can mean deeper or piled foundations and protection fencing during the build, which is worth knowing before the design is fixed.

## Single storey or two storey?

A single-storey extension gives a bigger ground floor and keeps the work away from the bedrooms. A two-storey one adds bedrooms without taking more garden, but in a conservation area it always needs planning. [Single or two-storey extension](https://www.tatton-projects.co.uk/blog/single-or-two-storey-extension) covers the trade-offs.

## What did our Wilmslow house get?

A few miles away, we extended a 1930s detached in Wilmslow front and rear, with a full-width rear extension and bi-folds onto a new terrace, an oak-framed porch, a re-render and every window replaced. The whole job, with the refurbishment, was circa £375,000.

[image:wilmslow-07-porch.jpg]
[caption:Wilmslow: the oak-framed porch added to the front of the house]

## What does an extension in Alderley Edge cost?

Our published rate is £2,400 to £3,600 per square metre of finished floor area, before VAT and fees, on our [cost guide](https://www.tatton-projects.co.uk/costs). On that rate, a 40 sq m extension is roughly £96,000 to £144,000 before the kitchen, VAT and fees.

The things that push it up here are structural glazing, deeper foundations near trees and remodelling the existing house to join it all up.

## How do you start?

Check the conservation area map first, then send us the drawings, or the address and what you want from the house. You'll get a written cost plan from the person who would run the job. More is on our [builders in Alderley Edge](https://www.tatton-projects.co.uk/builders-alderley-edge) and [extension builders](https://www.tatton-projects.co.uk/extension-builders-altrincham) pages.

## Sources

- [The Town and Country Planning (General Permitted Development) (England) Order 2015, Schedule 2, Part 1, Class A](https://www.legislation.gov.uk/uksi/2015/596/schedule/2/part/1), legislation.gov.uk
- [Conservation areas](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/conservation-areas/conservation_areas.aspx) and [conservation area appraisals](https://www.cheshireeast.gov.uk/planning/built-and-natural-environment/conservation_areas_appraisals/conservation_areas_appraisals.aspx), Cheshire East Council
- [Town and Country Planning Act 1990, section 211](https://www.legislation.gov.uk/ukpga/1990/8/section/211), legislation.gov.uk`
  },

  {
    slug: "whole-house-refurbishment-bowdon",
    title: "Whole-house refurbishment in Bowdon: what needs consent, and how is a period villa refurbished?",
    seoTitle: "Whole-house refurbishment Bowdon: consents and costs",
    summary: "Refurbishing a Victorian or Edwardian house in Bowdon: conservation areas, The Downs Article 4 direction, listed buildings, trees, the order of work and our published refurbishment rates.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Advice",
    readTime: "6 min",
    image: "images/wilmslow-03-stairs.jpg",
    featured: false,
    body: `A whole-house refurbishment of a Bowdon villa is mostly internal work, so it often needs no planning permission, but it nearly always needs Building Regulations approval. Bowdon and The Devisdale are conservation areas, so demolition, cladding, side extensions and tree work need consent. A listed house needs listed building consent for internal changes too.

This guide sets out the consents, then how we run a refurbishment of a big period house and what it costs.

## Which consents does a Bowdon refurbishment need?

Trafford's conservation area map shows Bowdon and The Devisdale, with The Downs and Ashley Heath alongside. Here is how the rules fall on a typical refurbishment:

- **Internal work.** Not development under planning law, so no planning permission, unless the house is listed.
- **Demolition.** Planning permission is generally needed to demolish a building in a conservation area, even an unlisted one.
- **Extensions and cladding.** Side extensions, two-storey rear extensions and render or cladding need an application.
- **Trees.** Six weeks' notice to Trafford before work on any tree more than 7.5 cm across at 1.5 m.

## Is your house under The Downs Article 4 direction?

Trafford lists parts of The Downs conservation area as covered by an Article 4 direction. On those houses, planning permission is likely to be needed for changes to windows, doors, roofs and chimneys, including uPVC windows, and for porches, gates, fences and walls.

If your house is near The Downs, check before you order windows. Like-for-like repair is the safer route anyway on a period front elevation.

## What if the house is listed?

Listed building consent is needed for any demolition, alteration or extension that affects a listed building's special character, and Trafford says extensions typically need planning permission as well. Working without consent is a criminal offence, so the consent comes before the strip-out, not after.

That can include things that feel routine: removing a fireplace, replacing doors, moving a partition or changing a staircase. Trafford offers pre-application advice for heritage sites, and it is worth using.

## How is a Bowdon villa refurbished?

Every whole-house refurbishment follows the same order, and a big period house just has more of each stage:

- **Strip-out and survey.** Take it back far enough to see the structure and the services.
- **Structure.** Repair or replace what's wrong, and put in any new openings and steels.
- **First fix.** New wiring, heating, plumbing and drainage, run while the walls and floors are open.
- **Plaster, joinery and finishes.** Then the kitchen, bathrooms and second fix.

[Building Control inspections](https://www.tatton-projects.co.uk/blog/building-control-inspections-extension) explains what gets inspected along the way.

## How do you keep the character?

The features that make a Bowdon house worth buying are usually the ones a careless refurbishment loses: staircases, cornices, panelled doors, fireplaces and sash windows. The sensible approach is to record them before the strip-out, and repair rather than replace wherever the condition allows.

Joinery that does need replacing should be made to match, not bought off a shelf. [Staircases and joinery in a remodel](https://www.tatton-projects.co.uk/blog/staircases-and-joinery-in-a-remodel) covers how we handle that.

[image:didsbury-09-bathroom-brass.jpg]
[caption:Didsbury, Manchester: a brass high-level cistern, period detail carried into a refurbished bathroom]

## Should you go down instead of out?

When the plot is tight or the street scene is protected, a basement can add space without changing the front of the house. Our Hale [basement conversion](/basement-conversions-altrincham) turned a cellar into a cinema room, a home office and a lounge. [Basement conversions in Hale and Bowdon](https://www.tatton-projects.co.uk/blog/basement-conversion-hale-bowdon) covers what's involved.

## What does a whole-house refurbishment in Bowdon cost?

Our published rate is £1,400 to £2,800 per square metre, before VAT and fees, depending on how far back the house goes and the finish. A 200 sq m house refurbished to a high standard is roughly £300,000 to £500,000. Bowdon houses are often larger, and the rate scales with the floor area.

Carry a contingency for what the strip-out finds. [What a whole-house refurbishment costs](https://www.tatton-projects.co.uk/blog/whole-house-refurbishment-cost-cheshire) has the breakdown.

## Can you live in the house during it?

For a back-to-brick refurbishment, most clients move out. The house is without services for a period and every room is a work area. On a phased job you can sometimes stay in part of the house. Our office is on The Downs, a few minutes away, and we'll tell you honestly which yours is.

More is on our [builders in Bowdon](https://www.tatton-projects.co.uk/builders-bowdon), [property refurbishment in Altrincham](https://www.tatton-projects.co.uk/property-refurbishment-altrincham) and [house renovations and kitchen refurbishment in Altrincham](https://www.tatton-projects.co.uk/house-renovations-altrincham) pages.

## Sources

- [Works in a conservation area](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/conservation-areas/works-conservation-area), Trafford Council
- [Article 4 Directions: heritage](https://www.trafford.gov.uk/planning-and-building-control/planning-support-and-information/article-4-directions/article-4-directions-heritage), Trafford Council
- [Building works on listed buildings](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/listed-buildings/building-works-listed-buildings-and-how-get-permission), Trafford Council
- [Trees in conservation areas](https://www.trafford.gov.uk/planning-and-building-control/heritage-and-conservation/tree-preservation-orders-tpos/trees-conservation-areas), Trafford Council
- [Town and Country Planning Act 1990, section 55](https://www.legislation.gov.uk/ukpga/1990/8/section/55), legislation.gov.uk`
  },

  {
    slug: "office-fit-out-wilmslow",
    title: "Office fit-out in Wilmslow: what does it cost, and what needs consent?",
    seoTitle: "Office fit-out Wilmslow: cost per sq ft and consents",
    summary: "Fitting out an office in Wilmslow: our 2026 Cat A and Cat B rates per sq ft, when planning applies, Building Regulations and fire safety, the landlord's licence and working around a live business.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "5 min",
    image: "images/stockport-office-01-boardroom.jpg",
    featured: false,
    body: `An office fit-out in Wilmslow costs roughly £45 to £70 per sq ft for Cat A and £70 to £110 for a standard Cat B on our 2026 rates, excluding VAT, fees and furniture. Purely internal work doesn't need planning permission, but it does need Building Regulations approval, usually a licence from your landlord, and a fire strategy kept live.

This guide covers the cost, the consents and how the work runs.

## What does an office fit-out in Wilmslow cost?

Our published fit-out rates for 2026, measured on net internal area and excluding VAT, professional fees and loose furniture:

- **Cat A:** £45 to £70 per sq ft. Ceilings, lighting, raised floor, basic mechanical and electrical, decoration.
- **Standard Cat B:** £70 to £110 per sq ft. Partitions, meeting rooms, tea point, carpet, data cabling, basic joinery.
- **High-specification Cat B:** £110 to £180 per sq ft and upwards. Bespoke joinery, feature lighting, acoustics, integrated AV.

The difference between the two categories is explained in [Cat A and Cat B fit-out](https://www.tatton-projects.co.uk/cat-a-cat-b-fit-out), and the full table is on our [cost guide](https://www.tatton-projects.co.uk/costs).

## What have offices like this cost?

A high-specification office in Stockport, with a frameless glass boardroom facing the street, wide-board oak floors, recessed linear lighting and a double-height stair, was circa £125,000. The Sentric Music Cat B fit-out in Liverpool was circa £110,000.

We don't publish the floor areas, so treat these as a sense of scale, not as rates per square foot.

[image:stockport-office-03-openplan.jpg]
[caption:Stockport: open plan with recessed linear lighting and oak flooring]

## Does an office fit-out need planning permission?

Work that affects only the inside of a building is not development under the Town and Country Planning Act, so a fit-out on its own needs no planning permission. External changes are different: new windows, plant on the roof or a new entrance may need it.

Signs are controlled separately under the advertisement regulations. If the building is listed, internal alterations that affect its character need listed building consent from Cheshire East. Wilmslow's conservation areas include St Bartholomew's, by the parish church, so check the map if you are near it.

## Which Building Regulations apply?

Most fit-outs involve work covered by the Building Regulations, approved by Cheshire East Building Control or a registered building control approver. The parts that come up most:

- **Fire, Approved Document B.** Escape routes, travel distances, fire doors and compartmentation when partitions move.
- **Access, Approved Document M.** Accessible toilets and routes through the floor.
- **Energy, Approved Document L.** Lighting, controls and any new heating or cooling.

Separately, the Regulatory Reform (Fire Safety) Order 2005 makes the employer or person in control responsible for a fire risk assessment. Change the layout and that assessment needs updating. [Fire safety in office fit-outs](https://www.tatton-projects.co.uk/blog/fire-safety-in-office-fit-outs) goes into the detail.

## What does the landlord need to approve?

If you lease the floor, the lease almost certainly requires a licence for alterations before work starts. The landlord will want drawings, method statements and insurance, and may require you to reinstate at the end. [Licence to alter](https://www.tatton-projects.co.uk/blog/licence-to-alter-office-fit-out) and [dilapidations](https://www.tatton-projects.co.uk/blog/dilapidations-and-fit-out) cover both.

## Can the business keep working during the fit-out?

Yes, with a phased programme. Our Stockport service centre floor, circa £175,000, was fitted out with ninety-plus staffed positions and the public coming through the doors every day. We also re-floored the walkways of an occupied office and built it a new welfare block without closing it.

Working around a live business typically adds 10 to 25 per cent, for out-of-hours work, phased handbacks and keeping routes separate.

## How do you get a price?

Send the floor plan or the address, and what the space needs to do. You'll get a written cost plan from the person who would run the job. More is on our [builders in Wilmslow](https://www.tatton-projects.co.uk/builders-wilmslow), [fit-out contractors in Cheshire](https://www.tatton-projects.co.uk/fit-out-contractors-cheshire) and [office fit-out in Altrincham](https://www.tatton-projects.co.uk/office-fit-out-altrincham) pages, and the rates are broken down in [office fit-out cost in Manchester](https://www.tatton-projects.co.uk/blog/office-fit-out-cost-per-square-foot-manchester).

## Sources

- [Town and Country Planning Act 1990, section 55](https://www.legislation.gov.uk/ukpga/1990/8/section/55), legislation.gov.uk
- [Fire safety: Approved Document B](https://www.gov.uk/government/publications/fire-safety-approved-document-b) and [Access to and use of buildings: Approved Document M](https://www.gov.uk/government/publications/access-to-and-use-of-buildings-approved-document-m), GOV.UK
- [The Regulatory Reform (Fire Safety) Order 2005](https://www.legislation.gov.uk/uksi/2005/1541/contents), legislation.gov.uk
- [Building control and building regulations](https://www.cheshireeast.gov.uk/planning/building_control/building-control-and-building-regulations.aspx), Cheshire East Council`
  },

  {
    slug: "kitchen-refurbishment-altrincham",
    title: "Kitchen refurbishment in Altrincham: when it's a builder's job, what it involves and how it's priced",
    seoTitle: "Kitchen Refurbishment Altrincham, Hale, Bowdon",
    summary: "Refurbishing or remodelling a kitchen in Altrincham, Hale or Bowdon: when walls, services or an extension come in, the consents, what moves the cost and how to price it.",
    metaDescription: "Kitchen refurbishment in Altrincham, Hale and Bowdon: when walls, services or an extension come in, the consents, and what moves the cost. 0161 706 2907.",
    date: "2026-11-16",
    author: "Dave Groom",
    category: "Advice",
    readTime: "6 min",
    image: "images/wilmslow-06-kitchen.jpg",
    featured: false,
    body: `A kitchen refurbishment in Altrincham, Hale or Bowdon becomes a builder's job, and a job for a [property renovation company](/house-renovations-altrincham), when the room itself changes: a wall comes out, the services move or the floor is replaced. If you keep the layout and swap the units, a kitchen company can usually do it. Once structure is involved, it needs Building Control and one firm running every trade.

That is the short answer. The rest of this guide is how to tell which kind of job you have, what tends to turn up when a kitchen in an older house is opened up, and what actually drives the price.

## Refurbishment, remodel or extension: which do you need?

Most kitchen projects fall into one of three kinds, and they are priced and run very differently.

- **Refurbishment.** Same room, same walls. New units, worktops, flooring, lighting and decoration, often with the electrics brought up to date while the walls are open.
- **Remodel.** The walls move. Typically the kitchen, dining room and back room become one space, which usually means taking out a load-bearing wall and putting in a steel.
- **Extension.** New floor area, usually across the back of the house or into the side return, with the kitchen built for the new room.

The kitchens on our work page all came as part of a bigger job. In Wilmslow, the ground floor of a 1930s detached was opened into a single kitchen and living space as part of a circa £375,000 extension and refurbishment. In Didsbury, both kitchens sat inside new rear extensions.

## What does a kitchen remodel in Hale or Bowdon involve?

Taking a wall out is the step that changes the job. A structural engineer designs the steel and its supports, Building Control approves and inspects it, and the openings are propped while the steel goes in. There is more on who does what in [removing a load-bearing wall](https://www.tatton-projects.co.uk/blog/removing-a-load-bearing-wall).

After the structure comes the order of work that every remodel follows: strip-out, first fix of the services, plastering, then the kitchen, second fix and finishes. The kitchen goes in near the end, not the start. Floors are best laid once, through the whole space, rather than patched around old walls.

## What turns up in older Altrincham kitchens?

Much of the housing around Altrincham, Hale and Bowdon is Victorian, Edwardian or 1930s. A kitchen in a house of that age has usually been altered more than once, and what is behind the plaster is only known once it comes off.

- **Wiring.** Either very old, or a patchwork of every decade since. If the walls are open, it is usually the time to sort it.
- **Pipework and drainage.** Moving the sink to an island means a new waste route, and the fall it needs decides where the sink can go.
- **Chimney breasts.** Sometimes removed in one room and left in the one above, which needs checking before anything else changes.
- **Earlier alterations.** An opening made without proper support, or a floor that has been patched rather than levelled.

None of these stop a job. They are the reason a sensible budget carries a contingency, and the reason a price given without opening anything up is a guess.

## Do you need planning permission or Building Control?

Internal work to a house rarely needs planning permission. The catch is location. Bowdon, The Downs and parts of Hale are conservation areas (more on our [builders in Bowdon](/builders-bowdon) page), and a listed building needs listed building consent from Trafford Council for most internal work, kitchens included.

Building Regulations apply more often. Removing a load-bearing wall needs approval. New electrical circuits, such as a cooker or induction hob supply, are notifiable work, and any change to the gas supply has to be made by a Gas Safe registered engineer. If an extension is involved, it needs Building Control in any case.

## What does a kitchen refurbishment cost?

We don't publish a rate for a kitchen on its own, because the kitchen itself can be anything from supplied units to bespoke joinery. What we do publish is the rate for the work around it, on our [cost guide](https://www.tatton-projects.co.uk/costs), before VAT and fees:

- **Whole-house refurbishment:** £1,400 to £2,800 per square metre, when the kitchen is one part of a wider refurbishment
- **Extension:** £2,400 to £3,600 per square metre of new floor area, when the kitchen goes into new space

For a sense of finished jobs, the two Didsbury kitchen extensions on our work page came in at circa £120,000 and circa £160,000, kitchens included. The difference between them is explained in [what a kitchen extension costs](https://www.tatton-projects.co.uk/blog/kitchen-extension-cost-manchester).

## What moves the price most?

On a kitchen remodel, the units are rarely the line that surprises people. These usually matter more:

- **Structure.** Whether a wall comes out, how long the steel spans and what it bears on.
- **Moving the wet services.** A sink or dishwasher on the opposite wall, or on an island, means new waste and supply routes.
- **The floor.** Running one floor through the kitchen and the rooms next to it means lifting what is there and levelling the subfloor.
- **Glazing.** New doors to the garden usually mean a new opening and a steel above it.
- **Lighting and electrics.** A new layout almost always means new circuits and a new lighting plan.

## Can you live at home while the kitchen is done?

For a kitchen remodel, usually yes, if the work is confined to the back of the house. Plan a temporary kitchen in another room, agree which rooms are sealed off, and expect short shutdowns of water and power while the services are changed over.

For a full back-to-brick refurbishment the answer changes. The house has no services for a period and every room becomes a work area, so most clients move out. We'll say plainly which yours is.

## How do you get a real price?

Send the address, some photos and what you want the kitchen to do. We'll visit, look at the structure and the services, and give you a written cost plan from the person who would run the job. More on how we run whole-house work is on our [house renovations in Altrincham](https://www.tatton-projects.co.uk/house-renovations-altrincham) page.`
  },

  {
    slug: "office-construction-cost-per-square-metre",
    title: "Office construction costs per square metre: new build versus fit-out",
    seoTitle: "Office Fit Out Costs per Square Metre (2026)",
    summary: "Office fit out costs per square metre in 2026: Cat A £480–£750, Cat B £750–£1,180, high-spec Cat B from £1,180 per sq m, ex VAT, and what moves the rate.",
    metaDescription: "Office fit out costs per square metre and per sq ft in 2026, for Cat A and Cat B, ex VAT, and what moves the rate on a real building.",
    date: "2026-11-16",
    updated: "2026-12-06",
    author: "Dave Groom",
    faqTitle: "Questions about office fit out costs",
    faqs: [
      ["What are office fit out costs per square metre?", "Our 2026 rates for Manchester and the North West are roughly £480 to £750 per square metre for a Cat A refresh, £750 to £1,180 for a standard Cat B and £1,180 to £1,940 or more for a high-specification Cat B, on net internal area, excluding VAT, professional fees and loose furniture."],
      ["What are office fit out costs per square foot?", "£45 to £70 per sq ft for a Cat A refresh, £70 to £110 for a standard Cat B and £110 to £180 and upwards for a high-specification Cat B, excluding VAT and furniture. The full table is on our [cost guide](/costs)."],
      ["How do you convert a cost per square foot to a cost per square metre?", "Multiply by 10.764, because one square metre is 10.764 square feet. £70 per sq ft is roughly £750 per square metre, and £110 per sq ft is roughly £1,180."],
      ["What is the biggest line in an office fit out cost?", "Mechanical and electrical. On a typical £110 per sq ft Cat B it is 30 to 40 per cent of the cost, and if one quote is well under the others, the gap is usually there."],
      ["Does fitting out an occupied office cost more?", "Yes. Working around a live business typically adds 10 to 25 per cent for out-of-hours labour, phased handbacks, dust and route separation and security. What a [Cat A fit out](/cat-a-cat-b-fit-out) includes is explained separately."]
    ],
    category: "Cost",
    readTime: "6 min",
    image: "images/stockport-office-03-openplan.jpg",
    featured: false,
    body: `Our 2026 office fit-out rates work out at roughly £480 to £750 per square metre for Cat A, £750 to £1,180 for a standard Cat B and £1,180 to £1,940 or more for a high-specification Cat B. That excludes VAT, fees and furniture. A new-build office adds the shell and core, which is priced from a cost plan.

Those figures are our published per square foot rates converted to square metres. This guide sets out both, explains why a new building is priced differently from a fit-out, and covers what moves the number on a real floor.

## What are the rates per square metre and per square foot?

These are all-in fit-out rates for Manchester and the North West in 2026, measured on net internal area, excluding VAT, professional fees and loose furniture. One square metre is 10.764 square feet, and the square metre figures are rounded.

- **Cat A refresh:** £45 to £70 per sq ft, or roughly £480 to £750 per sq m. Ceilings, lighting, raised floor, basic mechanical and electrical, decoration. What a [Cat A fit out](/cat-a-cat-b-fit-out) includes is explained separately.
- **Standard Cat B:** £70 to £110 per sq ft, or roughly £750 to £1,180 per sq m. Partitions, meeting rooms, tea point, carpet, data cabling, basic joinery.
- **High-specification Cat B:** £110 to £180 per sq ft and upwards, or roughly £1,180 to £1,940 per sq m and upwards. Bespoke joinery, feature lighting, acoustic treatment, integrated AV.

The full table is on our [cost guide](https://www.tatton-projects.co.uk/costs). If you are working in square feet, the breakdown of a typical Cat B is in [what an office fit-out costs per square foot](https://www.tatton-projects.co.uk/blog/office-fit-out-cost-per-square-foot-manchester).

## Why is a new-build office priced differently?

A new office building is three jobs stacked together. The shell and core is the frame, the envelope, the roof, the stair and lift cores, the landlord's plant and the drainage. Cat A turns the empty shell into a floor ready to let. Cat B turns that floor into somewhere a particular business works.

The fit-out rates above cover only the last two. The shell and core depends on things a rate can't see: the ground, the height of the building, the frame, the cladding and the site. We don't publish a rate for it, and a figure given before a site investigation and a design is a guess.

> A rate per square metre gets you a ballpark. On a new building, the ground and the abnormals decide whether the ballpark holds.

## Is it cheaper to fit out an existing building than to build new?

Like for like, a new building costs the shell and core plus the fit-out, so taking an existing floor avoids the first part. The real question is whether an existing building can do what you need. The building's existing services are the single biggest swing on a fit-out, and they are invisible on a floor plan.

A floor with good, recent mechanical and electrical services is a completely different job from one with twenty-year-old plant that won't take another forty desks. Some existing buildings are wrong for the business that wants them, and it is better to find that out before signing a lease. The difference between [Cat A and Cat B fit-out](https://www.tatton-projects.co.uk/cat-a-cat-b-fit-out) is worth understanding before that conversation.

## What moves the cost per square metre?

Five things matter more than the drawing:

- **The existing services.** The biggest swing, as above.
- **Whether the building is occupied.** Working around a live business typically adds 10 to 25 per cent for out-of-hours labour, phased handbacks, dust and route separation and security.
- **Ceiling height and structure.** Low soffits mean services fight each other, and every clash becomes a variation.
- **Access.** One goods lift and a two-hour delivery window is a different programme from a unit you can back a wagon up to.
- **How resolved the design is.** The one the client controls completely, and the one that costs most when it's wrong.

## Where does the money go?

On a typical £110 per sq ft Cat B, mechanical and electrical is the largest line at 30 to 40 per cent. Partitions, doors and glazing take about 15 per cent, ceilings and lighting 12 per cent, joinery and tea points 10 per cent and flooring 8 per cent. Preliminaries, management and profit make up the rest.

The proportions don't change when you convert to square metres. If one quote is well under the others, the gap is usually in the mechanical and electrical.

## Why do published figures vary so much between sources?

Most of the spread comes from what is being measured and what is included, not from the work itself. Before comparing any two figures, check:

- **The area.** Net internal area and gross internal area are different numbers for the same floor, and a rate on one isn't comparable with a rate on the other.
- **The scope.** Whether furniture, AV, IT and the landlord's shell are in or out.
- **VAT and fees.** Ours exclude both.
- **The region.** Ours are Manchester and the North West.

## What have real office projects cost?

Three of our finished office jobs give a sense of scale. The Sentric Music Cat B fit-out in Liverpool was circa £110,000. A high-specification office in Stockport, with a frameless glass boardroom, oak floors and a double-height stair, was circa £125,000.

A public-facing service floor in Stockport, with ninety-plus staffed positions, was circa £175,000 and never closed for a day. We don't publish the floor areas of these jobs, so they aren't per square metre figures, and they shouldn't be read as one.

## How do you get a figure you can hold?

Get a measured survey and an elemental cost plan before you commit to a lease length or a budget. It costs a fraction of the job. Send us the floor or the site and we'll give you a written cost plan from the person who would run it. More on how we deliver offices is on our [office fit-out in Manchester](https://www.tatton-projects.co.uk/office-fit-out-manchester) page.`
  },

  {
    slug: "loft-conversion-altrincham",
    title: "Loft conversion in Altrincham: what fits under your roof, and what it takes to build one properly",
    seoTitle: "Loft Conversion Altrincham: Dormer or Hip?",
    summary: "Most Altrincham houses can take a loft conversion if there is about 2.2 m under the ridge. Rooflight, dormer or hip-to-gable: what each gives you, planning and permitted development, Building Regulations, the party wall, and how to get a real price.",
    metaDescription: "Most Altrincham houses can take a loft conversion with about 2.2 m under the ridge. Rooflight, dormer or hip-to-gable, and when you need planning.",
    date: "2026-11-06",
    author: "Dave Groom",
    category: "Advice",
    readTime: "6 min",
    image: "images/knutsford-07-gable.jpg",
    featured: false,
    body: `Most houses in Altrincham, Hale, Timperley and Sale can take a loft conversion if there is around 2.2 m from the top of the ceiling joists to the underside of the ridge. The roof type decides what you can build: a rooflight conversion, a rear dormer or a hip-to-gable. Most are permitted development, but conservation areas and anything on the front of the house usually need planning.

That is the short version. The rest of this page is what we check on a first visit, and what a conversion has to get through before anyone sleeps up there.

## Will your loft actually convert?

Three things settle it before design starts:

- **Head height.** Measure from the top of the ceiling joists to the underside of the ridge board. About 2.2 m is the practical minimum, because the new floor and the insulated roof both eat into it. 2.4 m or more gives a room that feels like a room. Under 2.2 m is not impossible, but it means lowering ceilings below or raising the roof, which changes the job completely.
- **Roof structure.** Older houses, which is most of the 1930s semis around Altrincham and Timperley, have a cut roof: rafters, purlins and a clear loft. Newer houses, from roughly the 1960s on, have trussed rafters with a W of timber through the space. A trussed roof still converts, but the trusses are replaced with steel beams and new rafters, which is more structural work and more cost.
- **The stair.** It needs to land somewhere sensible, usually over the existing stair, and keep 2 m of headroom on the landing. Building Regulations allow a little less over the stair itself on a loft conversion, but the landing is the thing that catches people out. A bad stair position costs you a bedroom below.

Water tanks, boilers and chimney breasts all have to go somewhere too. None of them stop a conversion, but they belong in the design, not as a surprise on site.

## The three common types

**Rooflight conversion.** The roof stays as it is and windows go into the slope. Cheapest, quickest and the least likely to need planning, but you only get the floor area where the roof is already tall enough.

**Rear dormer.** A flat-roofed box built out of the back slope. It is the standard Altrincham loft because it turns the sloping ceiling into a full-height room, usually with space for a bedroom and an en suite. A full-width dormer is the most space; a smaller one keeps more of the roof.

**Hip-to-gable.** For semi-detached and end-terrace houses with a hipped roof, the sloping side is built up into a vertical gable, then a rear dormer goes on as well. This is what makes a lot of the 1930s semis in Timperley, Hale and [Sale](/builders-sale) work, because the hip takes most of the usable space away.

Mansards, which change the whole roof shape, are rarer here and nearly always need planning.

## Planning permission or permitted development

Most loft conversions on houses are permitted development, which means no planning application, as long as the extra roof space is within 40 cubic metres for a terraced house or 50 cubic metres for a semi or detached house, nothing goes on the roof slope facing the road, the roof does not get higher than the existing ridge, the materials match the house, and side windows are obscure glazed. Dormers also have to be set back from the eaves.

The exceptions matter around here. Permitted development for roof extensions does not apply in conservation areas, and much of Bowdon, the Devisdale and parts of Hale are conservation areas. Flats, listed buildings and houses where the permitted development rights were removed when they were built also need an application. If you are not sure, a lawful development certificate from Trafford is worth getting even when you do not strictly need permission, because it proves the conversion was lawful when you come to sell.

We cover how the same rules work for extensions in [do I need planning permission for an extension in Altrincham?](https://www.tatton-projects.co.uk/blog/do-i-need-planning-permission-for-an-extension-altrincham).

## Building Regulations

Every loft conversion needs Building Regulations approval, whether or not it needed planning. The inspector is looking at:

- **Structure.** New floor joists, because ceiling joists are not designed to carry a room, and steel beams to carry the floor and the dormer. A structural engineer designs these.
- **Fire.** Once you add a third storey the stair has to be a protected route to the front door, with fire doors to the rooms off it, and mains-wired interlinked smoke alarms on every floor. The new room needs an escape window.
- **Insulation.** The roof becomes the room's ceiling, so it has to meet current thermal standards. This is where head height gets used up.
- **Stairs, sound and ventilation.** Stair pitch and headroom, sound insulation between the new floor and the rooms below, and ventilation to any new bathroom.

How the inspections run, and why you should not let anything get covered up before the inspector has seen it, is in [Building Control inspections on an extension](https://www.tatton-projects.co.uk/blog/building-control-inspections-extension). A loft follows the same pattern.

## The party wall

On a semi or a terrace, the steel beams usually bear on the wall you share with your neighbour, and that is work under the Party Wall Act. Your neighbour gets formal notice at least two months before that work starts and can consent or ask for a surveyor. It is not optional and it is not a formality to leave until the week before. [The Party Wall Act explained](https://www.tatton-projects.co.uk/blog/party-wall-act-explained) sets out the notices and timings.

## What it is like to live through

A dormer loft conversion is typically six to ten weeks on site. The good news is that most of it happens from outside: scaffold goes up, the roof is opened from above and the dormer is built and made watertight before the ceiling below is touched. The disruptive part is the stair, which is usually the last few weeks. You can normally stay in the house throughout.

> The loft is the one extension that does not take any garden. On a plot in Altrincham, that is often the whole argument.

## How to get a real price

We do not put a loft price on the website because the honest answer depends on the roof: a rooflight conversion on a cut roof and a hip-to-gable with a full-width dormer on a trussed roof are not the same job. What we can do is look at your loft, measure the head height, check the roof structure and tell you what will fit before you spend anything on drawings. The way we price, and what a proper quote should include, is on the [costs page](https://www.tatton-projects.co.uk/costs).

If the loft is part of a bigger plan for the house, [house renovations in Altrincham](https://www.tatton-projects.co.uk/house-renovations-altrincham) covers how we run a whole-house project, and [removing a load-bearing wall](https://www.tatton-projects.co.uk/blog/removing-a-load-bearing-wall) explains the structural side that lofts and remodels share.`
  },

  {
    slug: "do-i-need-an-architect-for-an-extension",
    title: "Do I need an architect for an extension? What drawings you actually need, and who can do them",
    seoTitle: "Do I Need an Architect for an Extension? (UK Guide)",
    summary: "No law says you need an architect for an extension. You do need planning and Building Regulations drawings and structural calcs. Who should draw yours.",
    metaDescription: "No law says you need an architect for an extension. Which drawings planning and Building Regs need, when an architect is worth it, and the alternatives.",
    date: "2026-11-03",
    updated: "2026-12-08",
    author: "Dave Groom",
    category: "Advice",
    readTime: "5 min",
    image: "images/didsbury-08-rear-complete.jpg",
    featured: false,
    faqTitle: "Common questions about architects and extensions",
    faqs: [
      ["Do I need an architect for an extension?", "No. Nothing in law says a house extension has to be designed by an architect. You need drawings good enough for planning if the extension needs permission, Building Regulations drawings, and a structural engineer's calculations for any beams. An architect, an architectural technologist or a design-and-build route can produce them."],
      ["Do I need an architect for a single storey extension?", "Usually not. A single-storey rear extension within permitted development, with a flat roof and a clear layout, rarely needs the full architect service. Good Building Regulations drawings, proper structural calculations and a builder who reads them carefully will usually get you there."],
      ["Do I need an architect if my extension is permitted development?", "No. You still need Building Regulations approval and, for any steel, structural calculations. Many people also get a Lawful Development Certificate from the council so there's proof it was permitted."],
      ["When is an architect worth it for an extension?", "When the house is listed or in a conservation area, the extension changes how the whole ground floor works, there is a lot of structural glazing or an unusual roof, you are remodelling the whole house, or the site is tight, sloping or close to neighbours."],
      ["Can a builder draw the plans?", "Some builders offer design and build. Ask who actually does the design and the structural calculations, and get that in writing."],
      ["Is the architect's fee part of the build cost?", "No. Professional fees are separate from the build cost, along with VAT, Building Control and any party wall costs."]
    ],
    body: `No. Nothing in law says a house extension has to be designed by an architect. What you do need is drawings good enough for planning, if the extension needs permission, and for Building Regulations, plus a structural engineer's calculations for any beams. An architect, an architectural technologist or a design-and-build route can produce them.

The question that matters is which of those suits your house, and that comes down to how complicated the job is.

## The drawings an extension actually needs

Whoever you use, these are the pieces of paper most extensions need before a builder can price them properly:

- **Planning drawings**, if the extension is outside permitted development: existing and proposed plans and elevations, a location plan and a block plan. See [do I need planning permission for an extension?](https://www.tatton-projects.co.uk/blog/do-i-need-planning-permission-for-an-extension-altrincham)
- **Building Regulations drawings**. These still apply when you don't need planning. They show how the extension is built: foundations, walls, insulation, drainage, fire safety and ventilation. Building Control check them and then inspect the work, covered in [what Building Control inspect on an extension](https://www.tatton-projects.co.uk/blog/building-control-inspections-extension).
- **Structural calculations** from a structural engineer for steels, lintels and any wall coming out. More on that in [removing a load-bearing wall](https://www.tatton-projects.co.uk/blog/removing-a-load-bearing-wall).
- **Party wall notices**, if you're building on or near a shared boundary. See [the Party Wall Act explained](https://www.tatton-projects.co.uk/blog/party-wall-act-explained).

Planning drawings on their own are not enough to build from. A lot of quotes go wrong because a builder is pricing a planning set that says nothing about the structure.

## Architect, technologist or design and build

**An architect.** "Architect" is a protected title in the UK: only people registered with the Architects Registration Board can use it. You're paying for design, not just drawing. That earns its fee on a house where the layout is the hard part, in a conservation area or on a listed building, or where you want something better than the obvious box on the back.

**An architectural technologist.** Often chartered through CIAT. Strong on the technical side: Building Regulations drawings, construction details and getting approvals through. A good fit for a straightforward single-storey or two-storey extension where the design is fairly clear.

**Design and build.** One firm takes responsibility for the design and the construction. It can be quicker, with one point of contact. The thing to pin down is exactly who is doing the design, who is checking the structure, and whose insurance covers it if the design is wrong.

> The cheapest drawings are rarely the cheapest extension. Gaps in the drawings get filled on site, at site prices.

## When an architect is worth it

- The house is listed, or in a conservation area
- The extension changes how the whole ground floor works, not just adds a room
- There's a lot of structural glazing, or a roof that isn't a simple flat or pitched one
- You're remodelling the whole house, not adding to it
- The site is tight, sloping, or close to neighbours

## When a simpler route is fine

A single-storey rear extension within permitted development, with a flat roof and a clear layout, rarely needs the full architect service. Good Building Regulations drawings, proper structural calculations and a builder who reads them carefully will usually get you there.

## Where we come in

If you already have an architect and structural information, we can review the package, develop the construction scope and price the works. If you don't have drawings yet, it's still worth talking to us early: a builder looking at the idea before it's designed can tell you where the cost will sit and whether the budget and the brief are in the same place. Our working rates per square metre are on the [cost guide](https://www.tatton-projects.co.uk/costs), and [writing a brief for your architect](https://www.tatton-projects.co.uk/blog/writing-a-brief-for-your-architect) covers what to hand over.

[image:didsbury-07-rear-extension.jpg]
[caption:Didsbury, Manchester: the rear extension from the garden, full-width glazing tied into the original brick]

Send us the drawings, or just the house and what you want from it. You'll get a straight answer from the person who would run the job. More on how we work is on our [extension builders in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) page.`
  },

  {
    slug: "best-builders-altrincham",
    title: "Best builders in Altrincham (2026): who to call for an extension, a renovation, a basement or a new home",
    seoTitle: "Builders in Altrincham: Honest 2026 Shortlist",
    summary: "A straight shortlist of the builders people keep finding for Altrincham, Hale and Bowdon, who each one suits, and the five questions to ask before you let anyone price your job.",
    metaDescription: "Builders in Altrincham, Hale and Bowdon: an honest shortlist of who each suits, from a builder based on The Downs, plus five questions to ask first.",
    date: "2026-11-02",
    author: "Dave Groom",
    category: "Residential",
    readTime: "6 min",
    image: "images/wilmslow-04-front-after.jpg",
    featured: true,
    body: `Search for a builder in Altrincham and you get the same handful of names, plus Checkatrade, MyBuilder and the FMB directory. We're one of the names, based on The Downs, so rather than pretend the others don't exist, here's how we'd shortlist if it were our house.

Everything said about another company below comes from that company's own website. We haven't inspected their work and this isn't a ranking. The list is grouped by the kind of job each firm is set up for, which is what actually decides who you should call.

## First, be honest about the size of the job

- **Under about £50,000**: a garage conversion, a new bathroom, a small single-storey extension. A local general builder or a firm from a directory with plenty of recent reviews is usually the right call.
- **£100,000 and up**: a big extension, a whole-house refurbishment, a basement under the house, or a new home on your plot. You want a contractor who prices from drawings, runs one programme with every trade in sequence and handles Building Control and party walls.
- **One specialist job**: a cellar conversion or a single steel beam. A specialist often beats a generalist on price and speed.

## Local builders in Altrincham and Hale

**MDA Design & Build.** Describes itself as a building company based in Hale, Altrincham, and lists new builds, home extensions, renovations, cellar conversions, loft and garage conversions, conservatories and kitchens.

**KJL Builders.** A Manchester-based building firm offering building, renovation and property improvement services across the North West.

**OneSource Property Solutions.** Cheshire-based, offering building, refurbishment, cleaning and property improvement for homeowners, landlords and commercial clients, and Citation Health & Safety approved.

## Specialists

**Altrincham Basement & Cellar Conversions.** Basement and cellar conversion specialists in Altrincham, who say they were chosen to appear on "Make My Home Bigger" on the Sky Home Living channel.

**The Load Bearing Company.** Our sister company, for the structural jobs on their own: [steel beams, RSJs and load-bearing wall removal](https://www.theloadbearingcompany.co.uk/areas/altrincham) across Altrincham and the North West.

## The owner-managed main contractor: Tatton Projects

Us ([builders in Altrincham](/builders-altrincham)). We take on the bigger residential jobs from our office at Peel House on The Downs: extensions and remodels from around £100,000, whole-house refurbishments, basement conversions under existing houses, and one-off new homes in Altrincham, Hale, Bowdon and Timperley. The person who prices the job runs it on site. We're FMB members, Constructionline Gold and CITB registered, and we publish our 2026 rates on [What things cost](/costs).

See the work: the [Hale basement](/work/hale-basement-conversion), the [Wilmslow house](/work/wilmslow-house) and the [Knutsford new build](/work/knutsford-new-build). More on how we work is on [Builders in Altrincham](/builders-altrincham), [Home builders in Altrincham](/home-builders-altrincham) and [Property refurbishment, Altrincham](/property-refurbishment-altrincham).

## Five questions to ask any builder before they price

- **Who will be on site every day?** The person who priced it, a site manager, or a subcontractor you haven't met?
- **What's excluded?** Kitchens, glazing, electrics, decoration, skips and Building Control fees are the usual gaps between two "similar" prices.
- **Provisional sums.** How much of the price is a guess, and who carries the risk if it's wrong?
- **Trafford Council and party walls.** Altrincham, Hale and Bowdon fall under Trafford, and Bowdon and parts of Hale are conservation areas. Our [builders in Bowdon](/builders-bowdon) page covers the consents. Ask who handles planning conditions, Building Control and any party wall notices.
- **Proof, not logos.** Insurance certificates, FMB or TrustMark membership, and two recent clients you can ring.

## The short version

Small job: a well-reviewed local builder. One specialist task: a specialist. A big extension, a refurbishment, a basement or a new house in Altrincham, Hale or Bowdon: a main contractor who will be there every day. If that's you, [send us the drawings](/#enquire) and you'll get a written cost plan from the person who'd run the job.`
  },

  {
    slug: "best-extension-builders-manchester",
    title: "Best extension builders in Manchester (2026): a shortlist, and how to compare their prices",
    seoTitle: "Extension Builders Manchester: 2026 Guide",
    summary: "Extension builders in Manchester compared: who each suits, 2026 extension costs of £2,400–£3,600 per sq m, and how to compare two quotes properly.",
    metaDescription: "Extension builders in Manchester compared: who each suits, 2026 costs of £2,400–£3,600/sq m, and our £120K and £160K Didsbury extensions as examples.",
    date: "2026-11-02",
    updated: "2026-12-08",
    author: "Dave Groom",
    category: "Residential",
    readTime: "6 min",
    image: "images/didsbury-01-kitchen.jpg",
    featured: false,
    faqTitle: "Extension builders in Manchester: questions",
    faqs: [
      ["How do I choose extension builders in Manchester?", "Match the builder to the job. For a straightforward single-storey extension, a specialist extension firm is worth a call. For a big kitchen extension, a side return with structural work or an extension done with a whole-house refurbishment, choose a contractor who prices your drawings in writing and runs the job on site."],
      ["How much does a house extension cost in Manchester?", "A well-built single-storey extension costs about £2,400 to £3,600 per square metre of finished floor area before VAT and fees. A typical south Manchester kitchen extension, kitchen included, lands somewhere around £100,000 to £180,000."],
      ["How do I compare two extension quotes?", "Make sure both priced the same drawings and specification, check whether the kitchen, glazing and steel are included or provisional sums, ask who arranges party wall and build-over agreements, and ask who will actually be on site."],
      ["Do house extension builders in Manchester handle party walls?", "On a Manchester terrace or semi you will almost always need a party wall agreement, a build-over agreement or both. Ask each builder who arranges them and when, because they affect the start date."]
    ],
    body: `Extension builders in Manchester range from specialist extension firms to main contractors. A single-storey extension costs about £2,400 to £3,600 per square metre in 2026, and a south Manchester kitchen extension, kitchen included, typically lands around £100,000 to £180,000. Below is a shortlist, described in each firm's own words.

Ask Google or an AI assistant for the best extension builders in Manchester and you get a list of firms, plus Checkatrade and MyBuilder. We're on it too, building extensions from Didsbury to Hale, so here's a straight shortlist with the other firms described in their own words.

Everything said about another company below comes from that company's own website. This isn't a ranking, and we haven't inspected anyone else's work.

## Extension specialists covering Manchester

**First Choice Extensions.** Extension builders for Manchester, Cheshire, Lancashire and the North West, with extension cost calculators, 360° tours and time-lapse videos of past projects on its site.

**The Extension Guys.** A family-run business offering home extensions, garage conversions and plans drawn across the North West, with a fixed price guarantee, deposit protection and a 10-year guarantee.

**Manchester Builder.** A house extension builder for Manchester and Cheshire, carrying out extensions and refurbishments across Greater Manchester and north Cheshire, which says it employs only skilled tradesmen.

**MDA Design & Build.** Based in Hale, Altrincham, building home extensions alongside new builds, renovations and loft, cellar and garage conversions.

## Tatton Projects

Us. We build the larger extensions: side returns on Victorian terraces, full-width kitchen-diners on Edwardian semis, two-storey extensions, and extensions built together with a whole-house refurbishment. Recent Manchester work includes a £160,000 rear extension in Didsbury with a bookmatched marble island and minimal-frame sliders, and a £120,000 kitchen extension nearby under a full-length glazed roof. The person who prices the job runs it, and the steelwork goes in through our sister company [The Load Bearing Company](https://www.theloadbearingcompany.co.uk/areas/manchester).

Details and 2026 prices are on [Extension builders, Manchester](/extension-builders-manchester) and [Extension builders, Altrincham](/extension-builders-altrincham).

## What an extension costs in Manchester in 2026

A well-built single-storey extension costs about **£2,400–£3,600 per square metre** of finished floor area before VAT and fees. A typical south Manchester kitchen extension, kitchen included, lands somewhere around £100,000–£180,000. Our full rates are on [What things cost](/costs), and the long version is in [Kitchen extension cost, Manchester](/blog/kitchen-extension-cost-manchester).

## How to compare two extension quotes

- **Same drawings, same spec.** If one builder priced the architect's drawings and another priced "an extension", the numbers aren't comparable.
- **Kitchen, glazing and steel.** Check whether the kitchen, the sliders or roof glazing and the structural steel are in the price or are provisional sums.
- **Party wall and build-over agreements.** On a Manchester terrace or semi you'll almost always need one or both. Ask who arranges them and when.
- **Living in.** Ask how they'll keep you with a working kitchen, water and power, and on which days you won't have them.
- **Who's on site.** The person who priced it, or someone you'll meet on day one?

More on this is in [How to compare builders' quotes](/blog/how-to-compare-builders-quotes).

## The short version

For a straightforward single-storey extension, any of the specialists above is worth a call. For a big kitchen extension, a side return with structural work, or an extension done together with refurbishing the rest of the house, [send us the drawings](/#enquire). You'll get a written cost plan from the person who'd run the job.`
  },

  {
    slug: "best-office-fit-out-contractors-manchester",
    title: "Best office fit-out contractors in Manchester (2026): nationals, regionals and the owner-managed option",
    seoTitle: "Office Fit Out Manchester: Companies Compared (2026)",
    summary: "The best office fit out companies in Manchester, grouped by job size: nationals, regionals and owner-managed, plus 2026 costs and five questions to ask.",
    metaDescription: "Office fit out in Manchester: companies compared by job size, from national firms to owner-managed contractors, and the questions to ask before you get a price.",
    date: "2026-10-29",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "7 min",
    image: "images/sentric-01-lounge.jpg",
    featured: true,
    body: `Ask ChatGPT, Google or a commercial agent for the best office fit-out contractors in Manchester and you get a list. Most of the names on it are good. We are on it too, so rather than pretend the others don’t exist, here is how we would shortlist if we were the client, with the firms described in their own words.

Everything said about another company below comes from that company’s own website. We haven’t inspected their work and this isn’t a ranking: the list is grouped by the size of job each firm is set up for, which is the thing that actually decides who you should call.

## First, decide what size of job you have

Office fit-out in Manchester splits into three markets, and the contractors rarely cross between them.

- **£1m and above, usually multi-floor or a whole building.** National fit-out specialists with design teams, cost consultants and bid teams. Procurement is formal, often through a project manager or agent.
- **£250k to £1m, a floor or two.** Regional design-and-build firms with their own designers and site teams. Design-and-build in one contract is the norm here.
- **£50k to £500k, a floor, a suite or a refresh of an occupied office.** Owner-managed contractors who price the job themselves and run it on site. This is where the [Cat A refresh](/cat-a-cat-b-fit-out), the landlord’s refurbishment and the growing company’s first proper office sit.

Tell a firm honestly which band you are in and the good ones will say if it isn’t theirs.

## National fit-out specialists

**Overbury.** Describes itself as the UK’s leading office fit-out and refurbishment specialist, delivering fit-out and refurbishment projects for offices, higher education and science facilities across the UK. The reference point for large corporate and institutional work.

**Willmott Dixon Interiors.** The office fit-out and refurbishment arm of a national contractor, with principal-contractor capability for large refurbishments and work in occupied buildings.

**Morgan Lovell.** Office design and fit-out delivered as one design-and-build service; its site talks about transforming workplaces with inspirational office design and fit-out that your people will love. Suits organisations that want workplace strategy, design and construction from one provider.

## Regional design-and-build firms with a Manchester presence

**Oktra.** Workplace design and fit-out with a Manchester office; it describes expertise trusted by leading businesses throughout Manchester and the North West.

**Claremont.** Office interior design and build, fit-outs and furniture, from a North West base; its site covers design and build, fit-outs, furniture and workplace technology.

**Penketh Group.** Office fit-out, refurbishment, interiors and design, working across Manchester, Liverpool and the North West.

**Cheshire Design & Build NW.** Fully managed design and build across Cheshire and the North West, including commercial fit-outs alongside domestic work; FMB and NICEIC accredited.

## The owner-managed option: Tatton Projects

Us. We deliver Cat A and Cat B office fit-out, shopfitting, healthcare and hospitality fit-out and commercial refurbishment, mostly in the £50k to £500k band, from Altrincham across Manchester and the North West, and UK-wide for the right project. The person who prices the job is the person running it on site, and we are used to building around businesses that stay open: the Stockport service centre fit-out (£175K) kept ninety-plus staffed positions working every day, and the Sentric Music fit-out in Liverpool (£110K) delivered bespoke lighting, acoustic booths and a boardroom in a live building. Federation of Master Builders member, Constructionline Gold, CITB registered. 110+ projects and £8m delivered since 2020.

Our full office fit-out page, with the Cat A and Cat B rates we publish, is at [Office fit-out, Manchester](/office-fit-out-manchester) and [What things cost](/costs).

## How to compare them before you ask for a price

Whoever is on your list, ask the same five things.

- **Cat A or Cat B, and who owns the design?** If you are taking a lease, the landlord’s Cat A works and your Cat B fit-out are two scopes. A firm that cannot explain the boundary will miss something at the licence-to-alter stage.
- **Will the building stay open?** Occupied fit-out needs phasing, dust and noise control, out-of-hours working and a site manager who talks to your staff. Ask for an example of a job they did around a working office.
- **Who is on site every day?** Nationals send a site manager; owner-managed firms send the person who priced it. Both can be right. Know which you are buying.
- **What is excluded?** M&E is the biggest line in most fit-outs. Check whether the mechanical and electrical design, the fire strategy, the data cabling and the furniture are in or out.
- **Accreditations in writing.** Constructionline, CHAS or SafeContractor, the FMB, insurance certificates and a construction phase plan. Logos on a website are not evidence; certificates are.

## The short version

For a headquarters, call the nationals. For a floor or two with design included, the regionals. For a suite, a refresh or a refurbishment in a building that stays open, an owner-managed contractor who will be there every day. If that is you, [send us the floor plan](/#enquire) and we will tell you what it needs and what it should cost.`
  },

  {
    slug: "best-new-build-home-builders-cheshire",
    title: "Best builders for a one-off new build home in Cheshire (2026): who to shortlist and what to ask",
    seoTitle: "House Builders Cheshire: Fixed Price Guide",
    summary: "One-off new build home builders in Cheshire compared: who each one suits, the route each takes, and the questions that protect a self-build budget.",
    metaDescription: "One-off new build house builders in Cheshire compared, and how to turn allowances into a fixed price before you sign. Questions that protect a budget.",
    date: "2026-10-29",
    author: "Dave Groom",
    category: "New build",
    readTime: "7 min",
    image: "images/knutsford-05-complete.jpg",
    featured: false,
    body: `Building your own house in Cheshire is a £400k to £3m decision, and the first question is always the same: who do we trust to build it? Ask a search engine or an AI assistant and you get a shortlist. We are on it, so here is the honest version, with each firm described from its own website and the questions we would ask any of them, ourselves included.

Nothing here is a ranking. The firms are grouped by the route they offer, because that is what decides who fits your project.

## Three routes to a one-off home

- **Architect-led, traditional contract.** You appoint an architect and engineer, the drawings go out to tender, and a contractor builds to them under a JCT contract. Most control, most professional fees.
- **Design and build.** One firm designs and builds under one contract. Fewer fees and one point of responsibility; you need to trust their design team.
- **Developer plots and turnkey.** You buy a finished or part-finished home on a developer’s site, or commission a turnkey self-build from a firm that handles everything from planning to keys.

## Firms that build one-off homes in Cheshire

**Belmont Homes.** Interior architecture and property development; its site describes high-end residential developments and one-off new build homes across Cheshire. Design-led, with interiors as part of the offer.

**CB Homes.** Self-build homes in Cheshire; its site says it delivers the full self-build package for a unique and bespoke self-build home. The turnkey route.

**Cheshire Design & Build NW.** Fully managed design and build across Cheshire and the North West, listing kitchens, extensions, loft conversions and commercial fit-outs; FMB and NICEIC accredited. A design-and-build firm whose published range is mainly extensions and conversions.

**Hestia Homes of Cheshire.** Luxury new build developments and bespoke extensions, based in Cheshire and covering the North West of England. Development-led, high-end.

**Tatton Projects.** Us. One-off new build homes from £400k to £3m and beyond across Cheshire and Greater Manchester, architect-led or design and build, alongside small housing developments of two to thirty plots. The Knutsford family home (£400K) went from empty plot to completion with the same contracts manager who priced it on site throughout. Federation of Master Builders member, Constructionline Gold. Our published 2026 build rates per square metre are at [What things cost](/costs), and the service page is [New build homes, Cheshire](/new-build-homes-cheshire).

## If you would rather buy than build

**Eaton Homes** builds award-winning countryside new build homes in Beeston, Cheshire, with two, three and four bedroom homes to view. Developers like this suit buyers who want a new house without running a project.

## The questions that protect a self-build budget

- **Is the price a fixed sum against a specification, or a rate?** A one-off house should be priced against drawings and a written specification. If the kitchen, sanitaryware and floor finishes are provisional sums, the number will grow. Our guide to provisional sums explains how to read a quote.
- **What warranty, and who inspects?** A new home needs a structural warranty (NHBC, Premier Guarantee, LABC Warranty or similar) if you ever want to sell or mortgage it. Ask who the warranty provider is and when their inspections happen.
- **Which contract?** JCT Minor Works or Intermediate for a one-off house; the firm should expect you to want one. A builder who prefers an email and a handshake on a £600k house is telling you something.
- **Who runs the site, and how often will you see them?** Daily presence from the person responsible is the difference between a programme and a hope.
- **What happens to the groundworks price if the ground is bad?** Trial pits and a soil report before you sign save more arguments than anything else on this list.
- **How do stage payments work?** Monthly valuations against work done, with a retention, not large sums up front.

## The short version

Turnkey and want it all handled: CB Homes or a developer. Design-led with interiors: Belmont or Hestia. Architect-led or design and build with an owner-managed contractor on site every day, from £400k: us. Whoever you choose, get the specification, the warranty and the contract in writing before the first payment.

If you have a plot and drawings, or just a plot, [send them over](/#enquire) and we will give you a build cost you can plan around.`
  },

  {
    slug: "house-extension-cost-altrincham-cheshire",
    title: "What a house extension actually costs in Altrincham and Cheshire in 2026",
    seoTitle: "House extension cost 2026, Altrincham & Cheshire",
    summary: "Real 2026 rates for extensions in Altrincham, Hale and Cheshire, what's in the number, what moves it, and three of our own jobs with their final values.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Cost",
    readTime: "6 min",
    image: "images/didsbury-02-kitchen-garden.jpg",
    featured: false,
    body: `The question I get asked most on a first visit is the one nobody wants to answer: roughly what is this going to cost?

The online calculators give you a national average, which tells you very little about a 1930s semi in Hale or a detached house in Wilmslow. So here is what we actually work to.

## The working range

For an extension in Altrincham, Hale, Bowdon and across Cheshire in 2026, we work to **£2,400 to £3,600 per square metre** of new floor area. That excludes VAT and professional fees.

That covers single and two-storey extensions with the structural alterations needed to tie them into the existing house. A 30 sq m single-storey rear extension at those rates is roughly £72,000 to £108,000 before VAT and fees. Where it lands in that range depends mostly on the glazing, the structure and what goes inside it.

> An extension often costs more per square metre than a new build house. Nothing on an existing house is square, level or where the drawings say it is.

## Three real jobs

Rates per square metre only get you a ballpark. Here is what three finished projects actually came to.

**[Didsbury kitchen extension](https://www.tatton-projects.co.uk/work/didsbury-kitchen) — circa £120,000.** A kitchen extension under a full-length glazed roof, a crittall-style screen onto the garden, a new kitchen fitted, and flooring and tiling run through the house.

**[Didsbury extension](https://www.tatton-projects.co.uk/work/didsbury-extension) — circa £160,000.** A single-storey rear extension with steelwork, minimal-frame sliders and rooflights, a full kitchen install with a bookmatched marble island, plus a new staircase handrail through the house, fitted wardrobes and a bathroom.

**[Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house) — circa £375,000.** A tired 1930s detached extended front and rear, re-rendered, every window replaced, fully re-serviced, with a new oak staircase, oak-framed porch, driveway and landscaping.

[image:wilmslow-05-rear-after.jpg]
[caption:Wilmslow — the full-width rear extension with bi-folds onto the new terrace]

The pattern is the same on all three. The extension itself is rarely the whole job. The kitchen, the glazing and the rest of the house are where budgets grow.

## What moves the number

**Glazing.** Large sliders, glazed roofs and structural glass are some of the most expensive single items on an extension. They are also usually the reason people are extending in the first place, so budget for them properly rather than hoping.

**Structure.** Opening up the back of the house means steel, padstones, temporary support and a structural engineer's design that building control will sign off. Our sister company, [The Load Bearing Company](https://www.theloadbearingcompany.co.uk), does nothing but this work.

**The ground.** Foundation depth, nearby trees and drains all change the groundworks. If a public sewer runs where the extension is going, you will need a build-over agreement from the water company, which is United Utilities across most of Greater Manchester and Cheshire.

**The rest of the house.** Once the back of the house is open, most people want the heating upgraded, the electrics brought up to date and the flooring run through. That is sensible, but it is a separate budget line.

**Living in during the works.** Most of our clients stay at home. That is fine, but it means phasing, dust separation and a working kitchen somewhere, and it should be planned from day one.

## What to add on top

- **VAT** at 20 per cent on extension work to an existing house
- **Design fees** — architect or designer, and the structural engineer
- **Building control** — needed on almost every extension
- **Planning**, if the extension is outside permitted development — see [do I need planning permission for an extension?](https://www.tatton-projects.co.uk/blog/do-i-need-planning-permission-for-an-extension-altrincham)
- **Party wall surveyors**, if you are building on or near a shared boundary

## The honest advice

Get the drawings and the structural design resolved before you ask anyone to price it. Two quotes for an unresolved design are two guesses, and the cheaper one usually has more left out.

There are more ranges on our [cost guide](https://www.tatton-projects.co.uk/costs). If you send us the drawings, or even a sketch and a few photos, you will get a straight answer from the person who would run the job, including telling you if the budget and the brief don't match.`
  },

  {
    slug: "do-i-need-planning-permission-for-an-extension-altrincham",
    title: "Do I need planning permission for an extension? Altrincham, Hale and Cheshire",
    seoTitle: "Do I need planning permission for an extension?",
    summary: "When an extension in Altrincham, Hale or Cheshire needs planning, when it's permitted development, and the conservation area catch to check first.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Planning",
    readTime: "7 min",
    image: "images/didsbury-07-rear-extension.jpg",
    featured: false,
    body: `A lot of extensions don't need planning permission at all. A lot of people assume theirs is one of them, and find out otherwise when the neighbour complains.

Here is how it works in practice. This is a builder's summary, not legal advice. The national rules are published in full on the Planning Portal, and if you are anywhere near the limits, check there or with your council before you commit.

## First: which council are you in?

- **Altrincham, Hale, Bowdon, Timperley and [Sale](/builders-sale)** — Trafford Council
- **Wilmslow, Knutsford, Alderley Edge, Prestbury and Macclesfield** — Cheshire East Council
- **Didsbury and Chorlton** — Manchester City Council
- **Stockport, Bramhall and Cheadle** — Stockport Council

The national rules are the same everywhere. What differs is local policy, conservation areas and how each council's planning department reads a borderline case.

## Permitted development: the main limits

Houses in England have permitted development rights. These let you extend without a planning application, within limits. The main ones for extensions are:

- **Single-storey rear extension** — up to 3 metres deep for a semi or terrace, 4 metres for a detached house, and no more than 4 metres high
- **Larger single-storey rear extension** — up to 6 metres (semi or terrace) or 8 metres (detached), but only after the council has approved a prior approval application and your neighbours have been consulted
- **Close to the boundary** — within 2 metres of a boundary, the eaves can't be higher than 3 metres
- **Side extension** — single storey only, no more than 4 metres high and no wider than half the width of the original house
- **Two-storey rear extension** — no more than 3 metres deep, and at least 7 metres from the rear boundary
- **Coverage** — extensions and outbuildings together can't cover more than half the garden around the original house
- **Materials** — must look similar to the existing house
- **Nothing forward of the front** — anything beyond the principal elevation, or a side elevation facing a road, needs planning permission

"Original house" means the house as it was first built, or as it stood on 1 July 1948 if it is older. If a previous owner has already extended, that counts against your allowance.

## The catches that change everything

**Conservation areas.** Much of Bowdon (see [builders in Bowdon](/builders-bowdon)), and parts of Hale and Altrincham, sit in conservation areas, as do many village centres in Cheshire East. Inside one, side extensions, two-storey rear extensions and the larger rear extension route are not permitted development, and cladding is restricted. Check the council's conservation area maps before you assume anything.

**Article 4 directions.** A council can remove some permitted development rights in a particular area. They are less common than conservation areas, but they exist.

**Conditions on newer houses.** Many houses on estates built in the last few decades had their permitted development rights removed by a condition on the original planning permission. It is in the planning history for the estate, and it is worth ten minutes to look.

**Flats and maisonettes** have no permitted development rights for extensions. **Listed buildings** need listed building consent for almost any alteration.

## Permitted development is not "no paperwork"

Even when you don't need planning permission:

- **Building regulations approval** is needed on almost every extension — structure, foundations, fire safety, drainage, insulation and ventilation. This is not optional, and it is what your buyer's solicitor will ask for when you sell.
- **A Lawful Development Certificate** is worth getting. It is the council confirming in writing that the extension is permitted development. Without one, you are relying on your own reading of the rules.
- **The Party Wall Act** applies if you are building on the boundary, working on a shared wall, or digging foundations close to a neighbour's. Notices have to be served before work starts.
- **A build-over agreement** with the water company is needed if you are building over or near a public sewer.

## How we handle it

On every extension we price, we check the planning position before we talk about money. There is no point pricing a 6 metre extension that needs prior approval in a conservation area where it won't be allowed.

If you want to know whether your extension needs planning, send us the address and what you have in mind. We'll tell you which route it is, what it is likely to cost — the ranges are in [what a house extension actually costs](https://www.tatton-projects.co.uk/blog/house-extension-cost-altrincham-cheshire) — and who you'll need on the design side. More on how we work is on our [extension builders in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) page.`
  },

  {
    slug: "cost-to-build-a-house-cheshire",
    title: "What it costs to build a house in Cheshire in 2026",
    seoTitle: "Cost to build a house in Cheshire, 2026",
    summary: "2026 build costs per sq m for a new home in Cheshire, a worked example, and the costs outside the build rate that catch out first-time self-builders.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "New build",
    readTime: "6 min",
    image: "images/knutsford-05-complete.jpg",
    featured: false,
    body: `If you own a plot, or you're about to buy one, the first thing you need is a believable number for the build. Not the developer's figure, not a TV programme's, but what a one-off house costs to build here in 2026.

These are the rates we work to across Cheshire and Greater Manchester.

## The working ranges

Per square metre of finished floor area, excluding VAT, land, professional fees and abnormals:

- **Good standard — £2,000 to £2,600 per sq m.** A solid, well-built family house. Quality mainstream kitchen and bathrooms, standard glazing, conventional structure.
- **High specification — £2,600 to £3,800 per sq m.** Architect-led, structural glazing, bespoke joinery, underfloor heating throughout, air source heat pump or MVHR, landscaped grounds.
- **Exceptional — £3,800 to £5,500+ per sq m.** Basement, pool or spa, plant room, lift, gated approach, full home automation. The £2m+ house.

A [basement](/basement-conversions-altrincham) is priced on its own, at **£3,000 to £5,000 per sq m**. Excavation, retaining walls and waterproofing make it the most expensive floor of any house by a long way.

## A worked example

A 220 sq m house built to a good standard: 220 × £2,300 = roughly **£506,000** for the build.

Then add professional fees at 10 to 12 per cent, planning and building control, a structural warranty, service connections and the site's abnormals. A realistic all-in figure before the land is **£580,000 to £620,000**.

> The build rate is the number everyone quotes. The costs around it are the ones that catch out first-time self-builders.

## What a real job came to

Our [Knutsford new build](https://www.tatton-projects.co.uk/work/knutsford-new-build) came in at circa £400,000 for the build: brick and flint elevations, slate roof, everything from groundworks and drainage to landscaping and warranty sign-off.

[image:knutsford-06-front.jpg]
[caption:Knutsford — complete, brick and flint under a slate roof]

That's a different house on a different plot with a different specification from the worked example above. It's exactly why a rate per square metre gets you a ballpark and nothing more.

## What sits outside the build rate

**Professional fees.** Architect, structural engineer, and often a planning consultant, energy assessor and principal designer. Budget 10 to 12 per cent.

**Warranty.** Mortgage lenders generally want a ten-year structural warranty on a new home. Arrange it before work starts, not at the end.

**Service connections.** Electricity, water, drainage and, if you want it, gas. On a rural plot a long connection run can cost more than people expect, so get quotes early.

**Abnormals.** Ground conditions, trees and root protection, drainage, a sloping site, poor access. They are found by a site investigation, not by a rate per square metre, and they are where budgets go wrong.

**Community Infrastructure Levy.** Check whether your council charges CIL on new homes. If it does, self-builders can usually claim an exemption, but only if it's applied for before work starts.

**VAT.** Building a new home is generally zero-rated for VAT, unlike an extension, which carries the standard 20 per cent. Check with your accountant how it applies to your project.

## The honest advice

Before you commit to a plot or a design, get a site appraisal and an elemental cost plan. It costs a fraction of the build, and it's the difference between a number you can hold and one that grows every month.

The full set of ranges is on our [cost guide](https://www.tatton-projects.co.uk/costs), and more about how we build one-off homes is on our [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) page. If you send us the plot, you'll get a straight answer on what it costs to build out, and whether it's worth doing at all.`
  },

  {
    slug: "questions-to-ask-a-builder-before-you-sign",
    title: "Eight questions to ask a builder before you sign anything",
    seoTitle: "Questions to ask a builder before you sign",
    summary: "The eight questions that separate a builder you can trust from a cheap quote that grows, from an Altrincham contractor who gets asked them every week.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Advice",
    readTime: "5 min",
    image: "images/didsbury-01-kitchen.jpg",
    featured: false,
    body: `Most building disputes I have seen started before a spade went in the ground. The quote was vague, the contract was a text message, and the first real conversation about money happened halfway through the job.

If you are choosing a builder for an extension, a refurbishment or a new house, ask these eight questions. A good builder will be glad you did.

## 1. Who will actually run my job?

The person who sells you the job is often not the person who runs it. Ask who will be on site day to day, who makes decisions when something unexpected turns up, and who you call. At Tatton, the person who prices the job is the person who runs it.

## 2. Is this a fixed price, and what are the provisional sums?

A provisional sum is an allowance for something not yet designed or chosen, like a kitchen, the tiles or the foundations. It is a placeholder, not a price. A quote with a lot of provisional sums can look cheap and end up being the most expensive.

## 3. What contract will we sign?

There should be a written contract, not just a quote. Standard forms exist for exactly this. The JCT has contracts for homeowners, and the Federation of Master Builders publishes a plain-English building contract for its members' clients. Either is far better than an email chain.

## 4. How do the payments work?

Payments should follow the work: stages that are clearly defined and that you can see on site. Be wary of a large payment up front for anything other than specific materials that have to be ordered early.

## 5. What happens when something changes?

Something always changes. Ask how variations are handled. The right answer is that every change is priced and agreed in writing before it is carried out, so the final account never comes as a surprise.

## 6. What insurance do you hold?

Ask for public liability, employer's liability and contract works insurance, and ask to see the certificates. On a bigger job, ask who insures the existing structure while it is being worked on.

## 7. Who is handling building control, party walls and the structural engineer?

Someone has to apply for building control, serve party wall notices and get the structural calculations done. Find out who before you start, and make sure it's in writing.

## 8. Can I see a finished job like mine?

Photos are easy to borrow. Ask to see a completed project similar to yours, with its value, and ask whether you can speak to that client.

> If a builder can't answer these clearly, their price isn't comparable to one from a builder who can, however much cheaper it is.

## Where we stand

We are members of the Federation of Master Builders and hold Constructionline Gold. Our finished projects are on our [work page](https://www.tatton-projects.co.uk/work) with their real values, and our [cost guide](https://www.tatton-projects.co.uk/costs) shows the rates we work to before you've even called us.

If you're getting quotes for an extension or a new build in Altrincham, Hale or anywhere across Cheshire, send us the drawings and we'll answer every one of these questions in writing.`
  },

  {
    slug: "kitchen-extension-cost-manchester",
    title: "What a kitchen extension costs in Manchester: two Didsbury jobs compared",
    seoTitle: "Kitchen extension cost in Manchester, 2026",
    summary: "Two Didsbury kitchen extensions at circa £120,000 and £160,000: what each included, why the figures differ, and the 2026 rate to budget from.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Cost",
    readTime: "4 min",
    image: "images/didsbury-kitchen-04-kitchen.jpg",
    featured: false,
    body: `Two of the finished jobs on our work page are kitchen extensions in Didsbury. One came in at circa £120,000 and the other at circa £160,000.

Put those figures side by side and the obvious assumption is that the dearer one is simply bigger. Look at what each job actually included and you'll see why a single number for "a kitchen extension" tells you very little, and what to ask for when you get your own priced.

## The rate to start from

For an extension in Manchester and Cheshire in 2026, we work to **£2,400 to £3,600 per square metre** of new floor area, excluding VAT and professional fees. Where a job lands in that range depends mostly on the glazing, the structure and what goes inside it.

As an illustration only, not a quote: a 25 sq m kitchen extension at those rates comes to £60,000 to £90,000 before VAT and fees.

That rate is for the new space. It doesn't cover work to the rest of the house, and on a kitchen extension there usually is some. Both Didsbury jobs show it.

## The £120,000 job

The [Didsbury kitchen extension](https://www.tatton-projects.co.uk/work/didsbury-kitchen) included:

- A kitchen extension under a full-length glazed roof
- A crittall-style glazed screen and door onto the garden
- A new kitchen, fitted
- New flooring run through the house, herringbone and large-format tile

The glazed roof and the screen are the defining features, and both are made to measure. A glazed roof is a structural element in its own right. It has to be designed, supported and sealed to the house, it's usually installed by a specialist, and it brings its own decisions about heat, blinds and cleaning.

The flooring is the line people tend to forget. Running a new floor through the house, rather than stopping at the old kitchen door, means lifting what's there, levelling the subfloor and working in rooms that weren't otherwise part of the job. It's the right call for how the house feels at the end, but it is a cost of its own.

## The £160,000 job

The [Didsbury extension](https://www.tatton-projects.co.uk/work/didsbury-extension) included:

- A single-storey rear extension with structural steelwork
- Minimal-frame sliding glazing and rooflights
- A full kitchen with a bookmatched marble island
- The staircase railing and oak handrail replaced through the house
- Panelled under-stair storage and fitted wardrobes
- A bathroom

Three of those six lines have nothing to do with the extension. The staircase, the joinery and the bathroom are work to the existing house, done alongside the build.

The kitchen is a big variable on its own. Bookmatching means two slabs cut one after the other from the same block and opened out like the pages of a book, so the veining mirrors across the joint. That's a choice of stone, a careful templating job and a careful fitting job, and it costs more than a standard worktop.

[image:didsbury-03-kitchen-hob.jpg]
[caption:Didsbury extension: the bookmatched marble island, with the sliders onto the garden behind]

## Reading the difference

Put the two lists next to each other and the gap is easier to understand. The dearer job carried a staircase, joinery and a bathroom on top of the extension and the kitchen. The cheaper one's big feature was overhead, a full-length glazed roof, where the other used rooflights and a wall of sliders.

> A kitchen extension is rarely just an extension. The price is the new room plus whatever the rest of the house needs to match it.

What that means for your own budget:

- **Split the extension from the rest of the house.** Ask for them as separate lines, so you can see what the new room costs and what the extras cost.
- **Decide the glazing early.** A glazed roof, rooflights, sliders or a steel-look screen each change the structure and the price. There's more on the first two in [glazed roof or rooflights](https://www.tatton-projects.co.uk/blog/glazed-roof-or-rooflights-kitchen-extension).
- **Know who is supplying the kitchen.** A kitchen bought separately and fitted by the builder is priced differently from one included in the contract, and a kitchen shown as an allowance is a placeholder, not a price.
- **Count the flooring.** If it's running through the house, it needs measuring and pricing as part of the job.
- **Add VAT and fees.** VAT at 20 per cent applies to extension work on an existing house, and design, structural engineering and building control fees sit on top.

## Getting your own priced

The full set of rates is on our [cost guide](https://www.tatton-projects.co.uk/costs). If you send us the drawings, or a sketch with rough sizes and a few photos of the back of the house, you'll hear from the person who would run the job where it's likely to sit in that range and which parts of the brief are driving the number.`
  },

  {
    slug: "single-or-two-storey-extension",
    title: "Single-storey or two-storey extension: which is better value?",
    seoTitle: "Single or two-storey extension: which is better?",
    summary: "Going up as well as out changes the cost, the structure, the planning and the disruption. A builder's view on when a second storey is worth it.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Extensions",
    readTime: "4 min",
    image: "images/didsbury-07-rear-extension.jpg",
    featured: false,
    body: `A second storey changes almost everything about an extension: what it costs, how it's built, whether it needs a planning application and how much of the house you lose while it goes up. It's also very hard to add later, so it's worth deciding properly before the drawings are finished.

Here's how I'd weigh it up.

## Cost per square metre, and in total

We work to **£2,400 to £3,600 per square metre** of new floor area for extensions across Altrincham, Hale and Cheshire in 2026, excluding VAT and fees. That range covers single and two-storey work.

A two-storey extension always costs more in total than a single-storey one on the same footprint. But two of the most expensive parts of any extension are the foundations and the roof, and a second storey shares both with the floor below. You get twice the floor area from one set of groundworks and one roof. That's why, per square metre of new space, the upper floor often works out as better value than the ground floor.

The second storey brings costs of its own, though:

- Scaffolding to full height across the back of the house
- Structural openings at first floor as well as ground floor
- Tying the new roof into the existing one, which on a hipped roof can be a job in itself
- Upstairs rooms that need finishing, often including a bathroom or en-suite with its plumbing

So the value argument only holds if you actually need the upstairs space. A bedroom you don't want isn't good value at any rate per square metre.

## Structure

A single-storey extension usually means opening up the back wall of the house with steelwork, padstones and temporary support, all designed by a structural engineer and signed off by building control. Our sister company, [The Load Bearing Company](https://www.theloadbearingcompany.co.uk), does nothing but that kind of work.

A two-storey extension does all of that and more. The foundations are designed for the extra load. The new first floor has to line up with the existing one, which in an older house is rarely perfectly level. Openings may be needed upstairs as well as down. And the roofs have to meet properly, with pitches, eaves and tiles that match, so the extension doesn't look bolted on.

Building regulations also cover how people get out of new upstairs rooms in a fire, which can affect window sizes and the layout. Your designer and building control will set that out.

> If there's any chance you'll want to go up later, design the foundations for two storeys now. It's a small decision at the start and a very expensive one to put right afterwards.

## Planning and disruption

Two-storey extensions are more restricted under permitted development than single-storey ones, so they more often need a planning application. They're also judged more closely on what they do to the neighbours: overlooking, loss of light and how overbearing they feel from next door's garden.

I won't repeat the limits here. They're set out, with the conservation area catches, in [do I need planning permission for an extension?](https://www.tatton-projects.co.uk/blog/do-i-need-planning-permission-for-an-extension-altrincham) If your design is anywhere near them, check the Planning Portal or ask your council before you commit.

Disruption is the other big difference. A single-storey extension is mostly built outside the house. With the usual sequence, the shell goes up and is made weathertight before the back wall comes out, so the worst of the disruption is concentrated into the breakthrough and the fit-out.

A two-storey extension reaches into the bedrooms too. There's scaffolding across the back of the house, work at first floor and a period while the roofs are joined. You can still live at home through it, but it's harder going and the phasing needs more thought. There's more on that in [living at home during an extension](https://www.tatton-projects.co.uk/blog/living-at-home-during-an-extension).

## How I'd decide

- **If you're short of bedrooms or bathrooms**, a single-storey extension won't solve it, however good the kitchen is.
- **If what you want is a bigger kitchen and living space opening onto the garden**, single storey is usually the right answer, and it's where glazing and rooflights can do the most.
- **If the garden is small or the neighbours are close**, a two-storey extension has more impact on both, and the planning position matters more.
- **If you might go up later**, decide now, and have the foundations designed to suit.

## Pricing both options

If you're torn between the two, send us the drawings, or a sketch of each option with some photos of the back of the house. The person who would run the job will tell you what the structure involves and roughly where each option sits against our [published extension rates](https://www.tatton-projects.co.uk/costs), so you can compare them in real numbers. More on how we work is on our [extension builders in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) page.`
  },

  {
    slug: "glazed-roof-or-rooflights-kitchen-extension",
    title: "Glazed roof or rooflights? Getting light into a kitchen extension",
    seoTitle: "Glazed roof or rooflights for a kitchen extension",
    summary: "A glazed roof and a solid roof with rooflights light a kitchen extension very differently. Heat, condensation, blinds, cleaning and the regulations.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Design",
    readTime: "4 min",
    image: "images/didsbury-kitchen-05-glazed-roof.jpg",
    featured: false,
    body: `Build a kitchen extension on the back of a house and you take daylight away from the room it attaches to. The old back windows have gone, and the middle of the house is now further from the glass. Getting that light back is a big part of the design.

From above, there are two main ways to do it: a glazed roof, or a solid roof with rooflights. We've built both, in two kitchens in Didsbury, and they behave quite differently.

## Two Didsbury kitchens, two answers

The [Didsbury kitchen extension](https://www.tatton-projects.co.uk/work/didsbury-kitchen) sits under a full-length glazed roof. Daylight comes straight down over the island and the dining table, and from inside, the sky is part of the room.

The [Didsbury extension](https://www.tatton-projects.co.uk/work/didsbury-extension) went the other way: a solid roof with rooflights over the kitchen, and minimal-frame sliding glazing onto the garden. The ceiling stays a ceiling, so lighting and extraction have somewhere to go, and the daylight arrives where it's placed.

[image:didsbury-01-kitchen.jpg]
[caption:Didsbury extension: rooflights set into a solid ceiling over the kitchen]

Neither is the right answer everywhere. These are the things that decide it.

## Heat and condensation

Glass lets heat in as well as light. Roof glazing catches more of the high summer sun than a vertical window does, so a glazed roof facing south can make a kitchen uncomfortably warm on a summer afternoon. Solar-control coatings on the glass help, and so do opening vents or rooflights that let warm air out at high level.

In winter it works the other way. Even good modern glazing loses more heat than a well-insulated solid roof, so a large glazed area makes the room harder to keep warm.

Building regulations deal with this directly. New glazing in an extension has to meet thermal performance standards, and there's a limit on how much glazing an extension can have before you need to show, by calculation, that the house as a whole still performs well enough. The detail is in Approved Document L, and your building control officer or energy assessor will tell you where your design stands. Ask early, because the answer can change the design.

Then there's condensation. Glass is usually the coldest surface in the room, and a kitchen produces a lot of moisture. Put the two together and you get condensation, and on a roof it can drip rather than run down a frame.

The answers are mostly in the design: good sealed units with warm-edge spacers, frames with a proper thermal break, extraction that takes steam out at the hob, and some background ventilation. Rooflights have the same issue on a smaller scale.

> The glass is the easy part to choose. Heat, condensation, blinds and cleaning are what you live with.

## Blinds, cleaning, noise and safety

**Blinds.** A glazed roof over a kitchen needs a plan for shading, and it needs it before the glass is ordered. Some systems have blinds built inside the sealed unit; others take fitted roof blinds, often motorised because you can't reach them. Rooflight manufacturers usually offer fitted blinds too.

**Cleaning.** The outside of a glazed roof collects leaves, dust and bird droppings, and the gutter alongside it fills up. Work out how it will be cleaned safely before it's built. Self-cleaning coatings help, but they don't remove the job. Flat rooflights are usually set with a slight fall so rain runs off rather than sitting on the glass.

**Noise.** Rain on glass is louder than rain on an insulated roof. Some people love it. It's worth knowing before you commit.

**Safety.** Overhead glazing is usually specified with a laminated inner pane, so that if it's ever broken it stays in the frame rather than falling into the room. Let your designer and the glazing supplier set the specification.

## Choosing between them

- **Put the light where the house is darkest.** On a deep extension that's usually the junction with the old house, not the far end by the garden.
- **A wide extension with a wall of glazing onto the garden** often needs only rooflights over the working area, and keeps a solid ceiling for lights and extraction.
- **A long, narrow extension** can feel like a corridor under a solid roof, and that's where a glazed roof earns its keep.
- **Budget for the whole package.** A full glazed roof is generally a bigger line than a few rooflights, and it brings blinds and cleaning with it.

The back wall is the other half of the light question, and there's more on that in [bi-folds, sliders or steel-framed screens](https://www.tatton-projects.co.uk/blog/bifold-sliding-or-steel-framed-doors).

## Before you choose

Send us the drawings and tell us which way the back of the house faces. We'll tell you how we'd approach the roof and the glazing, what building control is likely to want to see, and what the choice does to the price. More on our extension work is on our [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) page.`
  },

  {
    slug: "bifold-sliding-or-steel-framed-doors",
    title: "Bi-folds, sliders or steel-framed screens for the back of an extension",
    seoTitle: "Bi-fold or sliding doors for an extension?",
    summary: "Bi-folds, minimal-frame sliders and crittall-style screens compared on sightlines, thresholds and the steel above, using three of our finished jobs.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Design",
    readTime: "4 min",
    image: "images/didsbury-kitchen-01-crittall.jpg",
    featured: false,
    body: `The back wall of an extension is usually where most of the glass goes, and a big share of the budget with it. It's also what you'll look at every day for as long as you live in the house, so it deserves more thought than a showroom visit.

On three of our finished jobs, the back wall went three different ways, and each suits a different way of living:

- **Bi-folds** if you want the garden and the kitchen to be one space in summer
- **Minimal-frame sliders** if you want the view all year, with as little frame as possible
- **A crittall-style screen with a door** if you want character, and a defined edge between inside and out

## Bi-folds: open the whole wall

The [Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house) has bi-fold doors in its full-width rear extension, opening onto a new terrace. Bi-folds are a run of panels that fold against each other and stack to one or both sides, so on a good day almost the whole opening is open.

The trade-off comes when they're closed. Every panel has its own frame, so you look out through a frame at every panel joint. The stack also takes up space inside or outside when the doors are open, and it needs planning around the furniture and the terrace.

[image:wilmslow-06-kitchen.jpg]
[caption:Wilmslow: bi-folds open from the kitchen onto the terrace, with a drainage channel along the threshold]

## Minimal-frame sliders: mostly glass

Our Didsbury extension uses minimal-frame sliding glazing. Large panes slide past each other on a track, and when they're closed all you see between them is a slim interlock. From inside, the back wall reads as glass.

What you give up is the fully open wall. On a standard slider at least one panel stays fixed or parks behind another, so you open part of the width, not all of it. Pocket sliders that disappear into the wall exist, but the wall has to be built around them. The panes are big and heavy, too, which makes delivery, handling and installation specialist work.

## Crittall-style screens: character over openness

The [Didsbury kitchen extension](https://www.tatton-projects.co.uk/work/didsbury-kitchen) has a crittall-style glazed screen with a door in it. The look comes from traditional steel windows: slim dark frames divided by glazing bars into smaller panes. You can get it in steel or in aluminium made to look like steel, and the two differ in cost, thermal performance and detail, so it's worth asking which one you're being quoted for.

A screen like this gives the room a strong edge and sits well on a period house. It opens through a door rather than across the whole wall, so it suits people who want the look and the light more than a wall that folds away in summer.

## Thresholds, steel and sightlines

None of the three is the cheap option, and all of them depend on the same few details.

**The threshold.** A level threshold, with the inside floor running straight out onto the terrace, is what a lot of people want. Normally the ground outside sits well below the damp-proof course to keep water away from the house. A level threshold takes that step away, so it has to be detailed properly: the door supplier's sill detail followed exactly, paving laid to fall away from the house, and usually a drainage channel right at the door. You can see one in front of both the Wilmslow bi-folds and the Didsbury screen.

**The steel above.** A wide opening in the back of a house needs a steel beam, sometimes more than one, designed by a structural engineer. Sliders and bi-folds are sensitive to movement in the structure above them. Most door manufacturers set a limit on how much the beam can deflect, and if the steel isn't designed to it, doors can bind and seals can suffer.

> Choose the doors before the engineer designs the steel. The beam is sized around the glass, not the other way round.

**Sightlines.** Where the beam sits matters as well. A beam that drops below the ceiling puts a band across the top of the view. With some thought at design stage, the steel can often be hidden within the ceiling depth so the glazing runs up to a clean line.

**The rules.** Building regulations require safety glass in the critical zones around doors and at low level, which in practice means these doors are glazed with toughened or laminated glass throughout. New doors and glazing also have to meet thermal standards, and the amount of glass counts towards the limit on glazed area in an extension, which I've covered in [glazed roof or rooflights](https://www.tatton-projects.co.uk/blog/glazed-roof-or-rooflights-kitchen-extension).

## What to send us

Send us the drawings with the style of door you're leaning towards, or photos of the back of the house if you haven't decided. The person who would run the job will tell you what each option means for the steel, the threshold and the price. More about how we build extensions is on our [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) page.`
  },

  {
    slug: "living-at-home-during-an-extension",
    title: "Living at home during an extension: how to make it work",
    seoTitle: "Living at home during a house extension",
    summary: "Most of our clients stay at home while we build. How to plan a temporary kitchen, contain the dust, handle service shutdowns and keep everyone talking.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Advice",
    readTime: "4 min",
    image: "images/wilmslow-02-during.jpg",
    featured: false,
    body: `Most of our clients stay at home while we build their extension. It works, but it works because it's planned from the start, not because everyone grits their teeth and hopes for the best.

This is what I'd talk through with any family planning to live in through the works.

## The kitchen, the services and the noisy days

On a lot of extensions the kitchen is the room being extended or knocked through, so you'll lose it for part of the job. Set up a temporary kitchen somewhere else in the house before that happens. It doesn't need to be much: a fridge, a kettle, a microwave, a plug-in hob or slow cooker, and a sink if you can manage one. A utility room is perfect if you have one.

Ask your builder two things early: how long the old kitchen can stay in use, and when the new one is due to be fitted and working.

With the usual sequence, the extension shell is built and made weathertight before the old back wall comes out. That keeps the house closed, and the old kitchen usable, for as long as possible.

At some point the water, the power and the heating will each be off for a while, usually to make connections into the new extension. On a well-run job these are planned, and you're told in advance rather than on the morning.

The days you'll notice most are the breakthrough, the steelwork going in and anything involving a disc cutter. If anyone works from home, plan those days around them.

Winter is harder. Once the back wall is out, the house is open to a new space that isn't heated yet, and keeping it warm can need temporary heating or a temporary screen.

## Keeping the dust on the right side

There's no such thing as a dust-free building site inside a house, and I won't pretend otherwise. What you can do is keep it contained.

- **Sealed dust screens** between the works and the rest of the house, taped at the top, bottom and sides, with a zipped door rather than a loose sheet
- **Floor and stair protection** on any route the trades have to use
- **A separate way in for the trades**, usually round the side of the house, so nobody carries a bag of plaster through your hall
- **Doors kept shut** to rooms you're not using, and anything precious moved or covered before the dusty work starts

> Dust follows the air. If a screen isn't sealed at the top, the bottom and both sides, it isn't really a screen.

Cutting, sanding and the breakthrough are the dustiest stages. If you're planning to go away at any point during the job, ask when they'll fall.

## Children, pets and next door

**Children.** A site has open trenches, scaffolding, skips and tools. The working area should be fenced or locked off, and children need to know clearly where they can't go.

**Pets.** Doors get left open, there are people in and out all day and the noise is constant. Cats get out and dogs get anxious. Keep them well away from the working area, and make sure the trades know they're there.

**Security and insurance.** Tell your home insurer before work starts. While the back of the house is open, it needs securing every night.

**Neighbours.** Tell them before you start, because skips, deliveries, parking and noise affect them too. If the work is on or near the boundary, party wall notices may need serving before anything starts.

## Keeping everyone talking

A lot of the friction on a lived-in job comes from not knowing what's happening tomorrow.

- **One person to talk to.** At Tatton, the person who prices the job is the person who runs it on site, so you're not passing messages along a chain.
- **A regular catch-up** at a set time, with a walk round and a look at what's coming next.
- **A list of decisions and when they're needed**: tiles, sockets, kitchen layout, door handles. Late decisions are one of the easiest ways for a job to slip.
- **Changes agreed in writing**, with a price, before they're carried out.

The same principles apply to commercial jobs where the building can't close, and there's more on that in [how to fit out a building without closing it](https://www.tatton-projects.co.uk/blog/building-around-a-business-that-cannot-close).

## If you're planning to stay put

Tell us at the start that you'll be living in, along with who's at home, any pets and how you use the house day to day. We'll plan the phasing, the temporary kitchen and the dust separation into the programme and the price from the start, rather than finding them halfway through. There's more on what extensions cost in [what a house extension actually costs](https://www.tatton-projects.co.uk/blog/house-extension-cost-altrincham-cheshire), and on how we work on our [extension builders in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) page.`
  },

  {
    slug: "extending-a-1930s-house",
    title: "Extending and remodelling a 1930s house: what to expect",
    seoTitle: "Extending a 1930s house: what to expect",
    summary: "How 1930s houses were built, what tends to turn up when you open one up, and what that means for an extension and remodel, with our Wilmslow job.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Extensions",
    readTime: "4 min",
    image: "images/wilmslow-01-before.jpg",
    featured: false,
    body: `Between the wars, the suburbs around Manchester grew fast, and a lot of the family houses in places like [Sale](/builders-sale), Altrincham, Stockport and Wilmslow date from then. They're good houses to extend: decent plots, sensible room sizes and solid brick. They also have a few habits worth knowing about before you open one up.

## How they were built

No two are identical, but most 1930s houses share a family resemblance.

- **Walls.** Usually brick, and by the 1930s often built with a cavity, though solid walls are still found. Many have render or pebbledash on the upper floor.
- **Roofs.** Hipped or gabled, covered in clay or concrete tiles.
- **Ground floors.** Often suspended timber, with air bricks in the outside walls ventilating the void underneath.
- **Foundations.** Shallow by modern standards.
- **Ceilings.** Lath and plaster in some, early plasterboard in others, and decades of alterations on top.
- **Internal walls.** Some carry the floors above, and in a hipped roof some can help hold up the roof as well.

## What turns up when you open one up

These are the things I'd plan for in a house of this age, rather than hope not to find.

- **Wall ties.** Early cavity walls were tied together with metal ties that can corrode over the decades. If they've failed, they need replacing.
- **Wiring.** Either very old, or a patchwork of every decade since. On a remodel, a full rewire usually makes sense.
- **The water supply.** Houses of this age can still have a lead pipe bringing water in from the street. It's worth replacing while the ground is open.
- **Drains.** Old clay drains can be cracked, root-damaged or shared with next door. A CCTV drain survey before the design is fixed is money well spent.
- **Earlier alterations.** A wall knocked through without proper support, an old lean-to, a previous extension that doesn't quite meet the house.
- **Asbestos.** Anything added or altered in later decades may contain it: textured ceilings, old floor tiles, garage roofs, flue pipes. If there's any doubt, get an asbestos survey before the strip-out.

> In a house this age, budget for what's behind the plaster, not just what's on the drawings.

## Joining new to old

**Foundations.** The extension's foundations are designed to current standards and are usually deeper than the original house's. The engineer will detail how the two meet, because old and new will move slightly differently.

**Structure.** Opening the back of the house means steelwork, padstones and temporary support, designed by a structural engineer and signed off by building control. Our sister company, [The Load Bearing Company](https://www.theloadbearingcompany.co.uk), specialises in exactly that.

**Floor levels and air bricks.** If the old house has a suspended timber floor, the new floor has to meet it at the same level, and the air bricks that ventilate the void can't simply be built over. The ventilation has to be carried through to the outside, or the old floor can start to decay.

**Insulation.** The extension is built to current building regulations. The old house isn't, so a remodel is a good time to improve it where you can.

**Looks.** Matching 1930s brick can be hard. At Wilmslow the whole house was re-rendered, so old and new read as one building.

## The Wilmslow job

The [Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house) shows what a 1930s house can become. It was a red-brick detached. We extended it front and rear, re-rendered it, replaced every window, put in a full-width rear extension with bi-folds onto a new terrace, and created an open-plan kitchen-living space with structural steel. It was completely re-serviced, with a new oak staircase, an oak-framed porch, a driveway and landscaping. It came to circa £375,000.

[image:wilmslow-04-front-after.jpg]
[caption:Wilmslow after the work: re-rendered, every window replaced, with a new oak-framed porch at the front]

It's also a good example of how these jobs grow. The re-servicing, the windows and the staircase aren't the extension. They're the rest of the house catching up with it, and once the walls are open it rarely makes sense to leave them. There's more on budgeting for that in [what a whole-house refurbishment costs](https://www.tatton-projects.co.uk/blog/whole-house-refurbishment-cost-cheshire).

Check the planning position early too, especially if the house is in a conservation area or has been extended before. The main points are in [do I need planning permission for an extension?](https://www.tatton-projects.co.uk/blog/do-i-need-planning-permission-for-an-extension-altrincham)

## If you own one

Send us the drawings, or photos of the house front and back with a note of what you'd like it to become. You'll hear from the person who would run the job about what we'd expect to find, what the structure involves and roughly where it sits against our [published rates](https://www.tatton-projects.co.uk/costs). If yours is one of the 1930s semis in Urmston or Flixton, our [builders in Urmston](https://www.tatton-projects.co.uk/builders-urmston) page covers the Trafford planning routes.`
  },

  {
    slug: "whole-house-refurbishment-cost-cheshire",
    title: "What a whole-house refurbishment costs in Cheshire in 2026",
    seoTitle: "Whole-house refurbishment cost, Cheshire 2026",
    summary: "2026 rates for a whole-house refurbishment in Cheshire, what pushes a house up the range, and why re-servicing is the line to budget for first.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Cost",
    readTime: "4 min",
    image: "images/wilmslow-05-rear-after.jpg",
    featured: false,
    body: `A whole-house refurbishment is the hardest kind of job to price from a drawing. A lot of what drives the cost is out of sight until the plaster comes off: the wiring, the pipes, the floors and the state of the structure.

Here's what we work to, and what decides where a house lands.

## The working range

For a whole-house refurbishment in Cheshire and Greater Manchester in 2026, we work to **£1,400 to £2,800 per square metre** of floor area, excluding VAT, professional fees and abnormals.

As an illustration only, not a quote: a 150 sq m house at those rates comes to £210,000 to £420,000.

That's a wide range, and it should be. By whole-house I mean stripping the house back, re-servicing it, and fitting new kitchen and bathrooms, joinery and decoration. A house that needs all that plus structural repairs is a different job from one that's sound and simply tired.

If you're extending at the same time, the new floor area is a separate line at extension rates, which we put at £2,400 to £3,600 per square metre.

On top of the rate, allow for:

- **VAT** at the standard 20 per cent on most refurbishment work to an existing home. A house that has stood empty for two years or more may qualify for a reduced rate, but the conditions are specific, so check with your accountant or HMRC's guidance before you count on it.
- **Professional fees**: architect or designer, structural engineer and building control.
- **Surveys**: measured, structural, drainage and asbestos where needed.
- **A contingency**, held by you, for what the strip-out uncovers.

## What pushes a house up the range

**Structural alterations.** Opening up the ground floor means steelwork, padstones and an engineer's design. Our sister company, [The Load Bearing Company](https://www.theloadbearingcompany.co.uk), specialises in this.

**Windows.** Replacing every window is a big line. New windows have to meet building regulations, either through an installer registered with a competent person scheme or with building control approval.

**Kitchen and bathrooms.** How many, and to what specification.

**Joinery.** A new staircase, internal doors and built-in storage add up quickly, and they're the things you touch every day.

**Condition.** Damp, a tired roof, failed wall ties or old repairs that need redoing. These are found on survey or at strip-out, not on a drawing.

**Insulation.** If you renovate a large part of a wall, floor or roof, building regulations can require you to bring its insulation up to modern standards at the same time. Check with building control at design stage.

**Living in.** Staying in the house during the work is possible, but it means phasing, dust separation and a working kitchen somewhere, and that has a cost. There's more in [living at home during an extension](https://www.tatton-projects.co.uk/blog/living-at-home-during-an-extension).

## Re-services: the line to budget for first

If the house needs re-servicing, budget for that first and choose the finishes with what's left.

Re-servicing means a rewire, new plumbing and usually a new or upgraded heating system. It's the least glamorous part of the job and the one you can't do later without undoing everything else. A rewire is notifiable electrical work, so it has to be carried out by a registered installer or signed off by building control, and you should collect the certificates at the end. They matter when you sell.

It's also the moment to decide on the heat source. If a heat pump might be in your future, it's worth designing the heating for it now, with pipework and emitters to suit.

> The best time to rewire a house is when the plaster is already off. The worst time is a year after you've decorated.

## Wilmslow as an example

The [Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house) came to circa £375,000. It was a 1930s red-brick detached, extended front and rear and re-rendered, with every window replaced, a complete re-service, an open-plan kitchen-living space with structural steel, a new oak staircase, an oak-framed porch, a driveway and landscaping.

[image:wilmslow-03-stairs.jpg]
[caption:Wilmslow: the new oak staircase and landing]

I can't give you a tidy rate per square metre for that job, and I wouldn't try. It was an extension, a whole-house refurbishment and external works together. The sensible way to budget a job like that is in parts: the existing house at refurbishment rates, the new floor area at extension rates, and the outside on its own. There's more on what you're likely to find in a house of that age in [extending and remodelling a 1930s house](https://www.tatton-projects.co.uk/blog/extending-a-1930s-house).

## Getting a figure you can hold

The full set of ranges is on our [cost guide](https://www.tatton-projects.co.uk/costs). Send us floor plans, or photos of each room with a rough floor area, and tell us what you want the house to be when it's finished. You'll hear from the person who would run the job where it's likely to sit in the range and which parts of it are driving the number.`
  },

  {
    slug: "flat-roof-options-for-extensions",
    title: "Flat roofs on extensions: EPDM, GRP, single-ply or zinc?",
    seoTitle: "Flat Roof Extension: EPDM, GRP or Single-Ply?",
    summary: "EPDM, GRP, single-ply and zinc compared for extension roofs: how each is laid, where it suits, and the details that matter more than the material.",
    metaDescription: "Flat roof extension options compared: EPDM, GRP, single-ply and zinc, how each is laid, where each suits, and the details that matter more than material.",
    date: "2026-10-17",
    updated: "2026-12-11",
    author: "Dave Groom",
    category: "Design",
    readTime: "5 min",
    image: "images/didsbury-08-rear-complete.jpg",
    featured: false,
    faqTitle: "Flat roof extension questions",
    faqs: [
      ["What is the best flat roof for an extension?", "It depends on the roof. A simple rectangle nobody looks down on suits EPDM or single-ply, an awkward shape with lots of penetrations suits GRP or another liquid-applied system, and a roof you can see from the bedrooms may justify zinc or a coloured membrane."],
      ["Is a flat roof single storey extension actually flat?", "No. A flat roof is built with a fall, from tapered timbers or tapered insulation, so rainwater runs to a gutter or outlet. Minimum falls are set by the British Standard and the membrane manufacturers, and a good design allows extra for settlement and tolerances."],
      ["Warm roof or cold roof for an extension?", "A warm roof is the usual choice for a new extension: insulation on top of the deck, a vapour control layer below it and the waterproofing on top, so the timber stays on the warm side. A cold roof relies on ventilation and carries a higher condensation risk."],
      ["Where do flat roof extensions leak?", "At the details rather than the middle: around rooflights, where the roof meets the house, and at edges, gutters and outlets. Rooflights need a proper upstand, the junction with the house needs a flashing and often a cavity tray, and outlets need an overflow."]
    ],
    body: `The best flat roof for a single storey extension depends on the shape and who looks down on it: EPDM or single-ply for a simple rectangle, GRP for awkward shapes with lots of penetrations, and zinc where it is seen from upstairs. Every flat roof needs a fall, and leaks start at the edges, not the middle.

The roof covering on a flat-roofed extension rarely gets much thought at the design stage. It usually appears on the drawings as one line of text, and then it's the thing you're relying on every time it rains.

Four coverings come up a lot on domestic extensions: EPDM, GRP, single-ply and zinc. The choice between them matters, but the build-up underneath and the details at the edges matter more.

## Flat roofs aren't flat

A flat roof is built with a fall, so rainwater runs to a gutter or outlet rather than sitting on the surface. The fall comes from tapered timbers or tapered insulation under the covering. The relevant British Standard and the membrane manufacturers set minimum falls, and a good design allows extra for the structure settling and for building tolerances, so the finished roof still drains. Standing water is bad news for any covering.

Underneath the covering, there are three common build-ups:

- **Warm roof.** Insulation sits on top of the deck, with a vapour control layer below it and the waterproofing on top. This is the usual choice for a new extension, because the timber structure stays on the warm side.
- **Cold roof.** Insulation sits between the joists, with a ventilated gap above it. It depends on that ventilation and carries a higher condensation risk, so it's used less on new work.
- **Inverted roof.** Insulation sits on top of the waterproofing, held down by paving or ballast. It's common where a roof is walked on.

Whichever you choose, the insulation has to meet building regulations for heat loss, and that sets its thickness. The total depth matters more than people expect. It decides how high the roof edge sits, how it meets the existing house, and whether it clears the sills of the bedroom windows above.

## The four main coverings

**EPDM.** A synthetic rubber membrane, often laid as a single sheet on a domestic extension, so there are few or no joints across the main area. It's flexible and forgiving, and usually black or dark grey. The skill is in the corners, upstands and trims.

**GRP.** Glass-reinforced plastic, which most people call fibreglass. It's laid wet on site, resin and glass matting over a timber deck, then finished with a coloured topcoat. It's seamless and suits awkward shapes, but it needs dry weather and the right temperature to cure, and a stable deck underneath, because it's rigid and doesn't like movement.

**Single-ply.** Thin sheet membranes, usually PVC or TPO, with the seams welded together with hot air. Strictly, EPDM is single-ply too, but in the trade the term usually means these. They're common on commercial roofs, come in a range of colours, and are fixed either mechanically or with adhesive.

**Zinc.** Metal sheets joined along raised standing seams. It looks crisp and suits a contemporary extension, especially one that's seen from upstairs. It needs a minimum pitch set by the manufacturer, a build-up designed so the underside of the zinc stays dry, and installers who work with it regularly. It's generally the most expensive of the four.

Whichever covering you choose, ask what guarantee comes with it, who backs it, and whether it depends on the roof being laid by an approved installer.

> A flat roof is only as good as its edges. The thinking should go into the corners, the upstands and the outlets, not just the sheet in the middle.

## Rooflights, abutments and edges

Leaks are far more likely at the details than in the middle of a roof.

- **Rooflights** sit on an upstand or kerb so the covering can be turned up around them. The manufacturer sets the minimum upstand height, and the falls need to carry water around the rooflight rather than leaving it sitting behind. If you're still deciding between rooflights and a glazed roof, that's covered in [glazed roof or rooflights](https://www.tatton-projects.co.uk/blog/glazed-roof-or-rooflights-kitchen-extension).
- **Where the roof meets the house**, the covering is turned up the wall and a flashing or cover trim is set into the brickwork above it. If the existing wall has a cavity, a cavity tray above the junction stops water inside the cavity from running down into the new roof.
- **Edges and gutters.** An open edge needs a drip trim that throws water clear into the gutter. A parapet looks cleaner but means outlets through the parapet or an internal gutter, and those need sizing properly and keeping clear, ideally with an overflow so a blocked outlet shows itself before it leaks.

## Which one for your roof

- **A simple rectangle that nobody looks down on** suits EPDM or single-ply.
- **An awkward shape with lots of penetrations** suits GRP or another liquid-applied system.
- **A roof you can see from the bedrooms** deserves more thought about how it looks. Zinc or a coloured membrane can look a lot better than a plain black sheet.
- **A roof you want to walk on** is a different design altogether, with the structure, the guarding and the planning position all to think about.

## Before the roof is specified

Send us the drawings and we'll go through the roof with you: the covering, the build-up, the falls, how it meets the house and the rooflights, and what each choice does to the price. Ranges for the whole extension are in [what a house extension actually costs](https://www.tatton-projects.co.uk/blog/house-extension-cost-altrincham-cheshire), and more on how we work is on our [extension builders in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) page.`
  },

  {
    slug: "underfloor-heating-in-an-extension",
    title: "Underfloor heating in an extension: wet or electric?",
    seoTitle: "Underfloor heating in an extension: wet or electric",
    summary: "Wet or electric underfloor heating in a new extension: screed, heat source, zoning, floor finishes, and joining it to the heating you already have.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Design",
    readTime: "5 min",
    image: "images/didsbury-02-kitchen-garden.jpg",
    featured: false,
    body: `In an open-plan kitchen extension with a wall of glass at one end and units along the other, there often isn't a sensible place left for a radiator. That's usually how the underfloor heating conversation starts.

It's a good system for an extension. But it's decided at slab level, not at the end, so the choices need making early.

## Wet or electric

**Wet underfloor heating** runs warm water from your heating system through pipes under the floor. In a new extension the pipes are usually laid in a screed; over a timber floor they sit in grooved boards or metal spreader plates. It costs more to put in, but it's generally the cheaper system to run, and it's the one to use for a whole room or a whole extension.

**Electric underfloor heating** uses mats or cables laid just under the floor finish. It's simpler and cheaper to install and adds very little height, but every unit of heat is a unit of electricity bought at your tariff. That makes it a good fit for small rooms like a shower room or en-suite, and a poor fit for a large kitchen-living space you want warm all winter.

For a whole extension I'd almost always go wet. For a small shower room off it, electric is often the sensible answer.

## The floor build-up

In a new extension, a wet system usually goes in like this: insulation on the slab, pipes clipped down on top, then a screed over them. The screed can be traditional sand and cement or a flowing screed, and the choice is worth making with the heating designer.

A few things matter:

- **The pipes are pressure-tested before the screed goes down**, and ideally kept under pressure while it's laid, so any damage shows straight away.
- **The screed has to dry before the floor finish goes on**, and it's tested for moisture first. Drying time needs to be in the programme from the start, not discovered at the end.
- **The heating is commissioned gradually**, following the screed and system manufacturers' guidance, rather than turned straight up to dry the floor quickly.
- **Floor levels are fixed early.** The depth of insulation, pipes and screed decides where the new floor finishes. It has to meet the existing floor at the same level and, if you want one, give you a level threshold to the garden. There's more on thresholds in [bi-folds, sliders or steel-framed screens](https://www.tatton-projects.co.uk/blog/bifold-sliding-or-steel-framed-doors).

## Heat source, zones and controls

**A boiler.** Underfloor heating runs at a lower water temperature than radiators. If it's joining a system that also runs radiators, it needs a mixing valve or blending set at the manifold to bring the temperature down for the floor. A heating engineer should also check that the boiler has the output for the extra area and that the pipework can carry it.

**A heat pump.** Heat pumps work best at low water temperatures, and so does underfloor heating, which is why the two suit each other. If a heat pump is likely in future, design the extension's heating around low temperatures now.

**The manifold.** All the pipes run back to a manifold, which needs a home: a cupboard or a corner of a utility room, somewhere it can be reached for maintenance. Find it a place on the drawings, not on the day.

> Underfloor heating is decided when the slab is designed. By the time you're choosing tiles, the important decisions have already been made.

**Zones.** Split the floor into zones, each with its own thermostat. At the least, the extension should be its own zone, and a kitchen and a living area often deserve one each.

Underfloor heating responds slowly. It works best held at a steady temperature with a modest setback overnight, not switched hard on and off like radiators.

**Glass.** Large glazing affects it in both directions. On a cold day a big glazed wall loses a lot of heat; on a sunny one it gains plenty. Ask the heating designer to check that the floor can meet the heat loss on its own, and set the controls up so the room doesn't overheat when the sun comes out.

The installer should commission the system properly and give you the paperwork, for your records and for building control.

## Floor finishes

- **Tile and stone** conduct heat well and are the natural partners for underfloor heating. Over a heated screed, the tiler needs to follow the tile and adhesive manufacturers' guidance on movement joints and any decoupling membrane.
- **Engineered timber** works if the manufacturer approves it for underfloor heating, within their surface temperature limit.
- **Solid timber** moves more with heat and moisture, so check carefully before choosing it.
- **Carpet and luxury vinyl tile** can work, but check each product's suitability. With carpet, check the combined thermal resistance of the carpet and underlay with the heating supplier.

## Before the slab is designed

Send us the extension drawings and tell us what heats the house now, with a photo of the boiler if you can. The person who would run the job will tell you how we'd heat the new space, how it joins up with what you've got, and what it means for the price. Rates for the extension itself are in [what a kitchen extension costs](https://www.tatton-projects.co.uk/blog/kitchen-extension-cost-manchester), and more on our work is on our [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) page.`
  },

  {
    slug: "staircases-and-joinery-in-a-remodel",
    title: "Staircases, handrails and joinery: the details that make a remodel",
    seoTitle: "Staircases and joinery in a house remodel",
    summary: "New staircases, oak handrails, under-stair storage and fitted wardrobes: what's involved, what the regulations ask of a stair, and when to decide.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Design",
    readTime: "4 min",
    image: "images/didsbury-05-hallway.jpg",
    featured: false,
    body: `Walk into a house that's just been remodelled and the first thing your hand finds is usually the handrail.

The extension gets the attention, but it's the staircase, the doors and the built-in joinery that you touch every day. They're also what makes the old part of the house feel as if it belongs with the new.

## Two ways to deal with the stair

At the [Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house), a 1930s detached we extended and remodelled, the work included a new oak staircase. At the [Didsbury extension](https://www.tatton-projects.co.uk/work/didsbury-extension), we replaced the staircase railing and the oak handrail through the house, with panelled storage built in under the stair.

Both are good answers to different houses. A new staircase lets you move the stair, change its shape or open it up, but it's the bigger job: the floor structure around the stairwell may need altering, and it has to meet current regulations in full. Keeping a sound existing staircase and replacing the balustrade and handrail holds on to the character of an older house, costs less and causes far less disruption, and it still changes how the hall feels.

[image:didsbury-10-landing.jpg]
[caption:Didsbury: the new oak handrail and painted spindles, carried up through the landings]

## What building regulations ask of a stair

This is the general picture for a private stair in a house in England. The detail is in Approved Document K, and building control has the final say on your job.

- **Steepness.** A private stair should be no steeper than 42 degrees.
- **Even steps.** The rise and going of each step have to sit within set limits and stay the same along the flight.
- **Headroom.** Generally at least 2 metres clear above the line of the stair.
- **Handrails.** On at least one side if the stair is less than a metre wide, and on both sides if it's wider. The top of the handrail sits between 900mm and 1,000mm above the line of the stair.
- **Guarding.** Balustrades shouldn't have gaps a 100mm sphere could pass through, and in a home they shouldn't be easy for a small child to climb, which is why horizontal rails are usually avoided.

If you're putting in a new staircase, talk to building control before you order it. If you're only replacing the balustrade or handrail, I'd still build it to the current guarding rules.

One more point for taller houses. If your house has a floor more than 4.5 metres above ground level, which usually means three storeys or more, the stair is normally the protected escape route. Opening it up to a living space needs a fire strategy that building control is happy with before any walls come down.

## Oak, paint and built-in joinery

**Oak.** Handrails are usually solid oak; treads can be solid or oak-clad. Oak moves with the moisture in the air, so it's best brought into the house to settle before it's fitted, and fitted after the wet trades have finished. An oil finish is easy to touch up; a lacquer resists marks better but is harder to repair invisibly.

**Paint and oak together.** A painted balustrade under an oak handrail, as at Didsbury, gives you the warmth of timber where your hand goes and a crisp painted finish everywhere else.

**Under the stair.** The space under a staircase is often wasted. Panelled storage built to the line of the stair turns it into proper cupboards. If your meters or consumer unit live under the stair, as they often do, they have to stay accessible.

[image:didsbury-06-understair.jpg]
[caption:Didsbury: panelled storage built in under the stair, following the line of the flight]

**Fitted wardrobes.** Built to the room rather than bought to a size, and scribed to walls that are never quite square. Plan the lighting and any sockets inside them before the plastering, not after.

> Joinery is the last trade on site and should be one of the first things decided.

## Getting the timing right

- The stair position affects the floor structure, so it's decided with the engineer, early.
- Wardrobe and storage positions affect the electrics and sometimes the heating, so they're fixed before first fix.
- Bespoke joinery is made to order from site measurements, so it's measured once the walls are plastered, and ordered in time to arrive when the house is ready for it.
- It's fitted late, once the wet trades are finished and the house is warm and dry, and it's protected until handover.

## Bringing us your plans

Send us the drawings, or photos of the hall, stair and landing with a note of what you'd like to change. The person who would run the job will tell you what's involved, what building control will want to see, and how it fits into the rest of the work. If the house is older, [extending and remodelling a 1930s house](https://www.tatton-projects.co.uk/blog/extending-a-1930s-house) covers what else tends to turn up, and our [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) page has more on how we work.`
  },

  {
    slug: "removing-a-load-bearing-wall",
    title: "Removing a load-bearing wall: who designs it and who signs it off",
    seoTitle: "Removing a load-bearing wall: who signs it off",
    summary: "Taking out a load-bearing wall involves an engineer, building control and the builder. Who does what, in what order, and the paperwork to keep.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Structure",
    readTime: "5 min",
    image: "images/wilmslow-06-kitchen.jpg",
    featured: false,
    body: `Knocking two rooms into one sounds like a weekend job. Done properly, it is a small structural project with a designer, a set of calculations, temporary support, an inspection and a certificate at the end, and the order those happen in matters.

Most of the confusion is about who is responsible for what. So here is how it actually works.

## First, is it load-bearing?

Some clues are easy to read. If the floor joists above run across the wall and rest on it, it is almost certainly carrying them. If there is a wall directly above it on the next floor, it may well be carrying that too. A spine wall running front to back through the middle of a house is a common one.

But houses lie. Older houses in particular have walls that pick up loads nobody intended, from roof timbers, from a water tank, from a previous owner's alteration. A wall that looks like a flimsy partition can be doing real work. The only person who can tell you for certain is a structural engineer, and often only once a floorboard or a patch of ceiling has come up so they can see what is there.

## Who does what

There are three separate jobs here, and sometimes a fourth.

**The structural engineer designs it.** They work out the loads coming down onto the new opening, size the beam (usually steel, sometimes timber or a steel and timber flitch beam), and design the bearings at each end. That means the padstones the beam sits on, and a check that the masonry and foundations below can take the new load. You get a set of calculations and a drawing.

**Building control checks it.** Removing a load-bearing wall is building work under the Building Regulations, so it needs approval from a building control body, either your council or a registered building control approver. They check the engineer's calculations and inspect the work on site. I've written separately about [what building control inspects and when](https://www.tatton-projects.co.uk/blog/building-control-inspections-extension).

**The builder holds the house up while it happens.** The temporary works, meaning the props, the needles through the wall above and the sequence of cutting out, are the contractor's responsibility. That is where the real risk sits on the day.

**A party wall surveyor, if the beam bears into a party wall.** In a semi or a terrace, one end of the beam often sits in the wall you share with next door. Cutting into a party wall needs notice under the Party Wall Act, and that has its own timescale. There is more in [the Party Wall Act for homeowners](https://www.tatton-projects.co.uk/blog/party-wall-act-explained).

> The engineer designs it, building control checks it, and the builder keeps the house standing while it's done. Those are three different jobs, and all three need doing properly.

## What happens on site

The sequence is broadly the same every time. The area is cleared and protected, floors and ceilings are opened up where needed, and the structure above is supported on temporary props before anything is removed. Then the wall comes out, the padstones go in, the beam is lifted into place and packed tight to the structure above. Only once that packing has hardened do the props come out.

Steel isn't left bare. In a house it usually needs fire protection, typically plasterboard boxing or an intumescent paint, to whatever standard building control asks for. Building control will generally want to see the beam and its bearings before they are covered, so that inspection has to be booked at the right moment.

Then there are the bits people don't expect.

**Point loads.** A wall spreads its load along its length. A beam gathers that load up and puts it down at two points. Whatever sits under those points has to cope, and sometimes that means a new pier, a bigger padstone or a new pad foundation. You only find out by looking.

**Chimney breasts.** Taking out a chimney breast on the ground floor leaves the breast and stack above with nothing underneath them. They have to be properly supported, building control will want to see how, and if the breast is on a party wall, the Party Wall Act applies again.

**Services.** Walls carry pipes and cables. Rerouting them is part of the job and should be in the price, not discovered on the day.

**Making good.** Once the wall has gone, the floor finishes either side rarely line up, and the ceiling needs patching or replacing. Budget for the finished room, not just the opening.

## The paperwork to keep

When the job is finished you should have the engineer's calculations and drawing, the building control completion certificate, and any party wall award. Keep them with the deeds. A buyer's solicitor will ask for them, and a missing certificate for a structural alteration is an awkward thing to sort out halfway through a sale.

Structural alterations are the whole business of our sister company, [The Load Bearing Company](https://www.theloadbearingcompany.co.uk). Opening up the back of a house for an extension usually involves exactly this kind of work, which is why it is part of how we run [extensions in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) and across Cheshire.


The same goes for the rest of an extension: [do I need a structural engineer for an extension?](https://www.tatton-projects.co.uk/blog/do-i-need-a-structural-engineer-for-an-extension) covers when calculations are needed and who arranges them.
## Before you ask for a price

Send us photos of the wall from both sides, the ceiling and floor above it, and any drawings you have. We'll tell you what is likely to be involved, who you'll need, and roughly what it means for the budget, before anyone starts knocking anything down.`
  },

  {
    slug: "building-control-inspections-extension",
    title: "What building control inspects on an extension, stage by stage",
    seoTitle: "Building Control Inspections on an Extension",
    summary: "Full plans or building notice, the stages building control usually inspects on an extension, and why your buyer's solicitor will ask for the certificate.",
    metaDescription: "The stages Building Control inspects on an extension, full plans vs building notice, and why a buyer's solicitor will ask for the certificate.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Regulations",
    readTime: "4 min",
    image: "images/didsbury-07-rear-extension.jpg",
    featured: false,
    body: `Building control is the part of an extension most homeowners never see, and the part a buyer's solicitor asks about first when the house is sold.

It is also separate from planning, which surprises people. Planning decides whether you can build something at all. Building regulations decide how it is built: structure, foundations, fire safety, drainage, insulation and ventilation. An extension that doesn't need planning permission still almost always needs building regulations approval. The planning side is covered in [do I need planning permission for an extension?](https://www.tatton-projects.co.uk/blog/do-i-need-planning-permission-for-an-extension-altrincham)

This is a builder's guide, not the regulations themselves. Your building control body's own guidance is the one to follow.

## Who does it, and which route

You have a choice of building control body. One is your local council. The other is a registered building control approver, a private firm registered with the Building Safety Regulator. Both work to the same regulations.

With the council, there are two main routes for an extension.

**Full plans.** Drawings, structural calculations and specifications go in before work starts, and the council checks them and issues a decision. You start on site knowing the design complies. For anything with real structure in it, this is the route I'd recommend.

**Building notice.** You give notice and the work is inspected as it goes, with no plan approval up front. It can be quicker to get started, but if an inspector disagrees with something that's already built, it has to change. A building notice also generally isn't available where you are building over or close to a public sewer, which is more common than people think. There is more on that in [building over a sewer](https://www.tatton-projects.co.uk/blog/build-over-agreement-explained).

A private approver works through its own notice system, but the inspections on site are much the same.

## The stages they usually want to see

Every building control body publishes its own list and its own notice periods, and you get yours when the application is accepted. On a typical extension it looks something like this:

- **Commencement**, so they know work has started
- **Foundation excavations**, before any concrete goes in
- **Damp-proof course and oversite**, including the floor insulation and membrane before they are covered
- **Drainage**, laid and ready to test before it is backfilled
- **Structural steel**, with its bearings, before it is boxed in
- **Roof structure and insulation**
- **Pre-plaster**, while insulation and fire-stopping can still be seen
- **Completion**

Not every stage applies to every job, and inspectors sometimes combine visits. The principle doesn't change: they need to see each critical element before it is covered up.

[image:wilmslow-02-during.jpg]
[caption:Wilmslow: the rear extension walls coming out of the ground. By this stage the foundations are already buried.]

> Building control is not a clerk of works. They see the job at key stages, usually for a short visit each time. Everything in between is down to the builder.

If a stage is missed, the inspector can ask for work to be opened up so they can see it. That means digging out a drain run or cutting into a finished ceiling, which nobody enjoys paying for. Calling inspections at the right time is part of running the job properly.

## The certificates that come from other people

Building control isn't the only sign-off on an extension. Some work is self-certified by installers registered with a government-approved competent person scheme:

- **Electrical work**, by a registered electrician, who issues an electrical installation certificate and notifies the work
- **Gas work**, including a new or moved boiler, by a Gas Safe registered engineer
- **Replacement windows and doors** elsewhere in the house, by a registered installer

Heavily glazed extensions can also need extra calculations to show they meet the energy efficiency requirements. Your designer should flag that early, because it can affect how much glass you can have.

Building control will usually want to see the relevant certificates before they issue their own.

## The completion certificate, and why it matters when you sell

When the work is finished and building control is satisfied, the council issues a completion certificate, or a private approver issues a final certificate. File it with the deeds.

When you sell, the buyer's solicitor will ask whether any extension or structural work had building regulations approval, and for the paperwork that proves it. Without it, the sale can stall, and the options are not great. One is to apply to the council to regularise the work after the event, which can mean opening parts of it up for inspection. The other is an indemnity policy, which deals with the legal risk but says nothing about whether the extension was built properly.


Building Control will check the structure against the engineer's calculations. [Do I need a structural engineer for an extension?](https://www.tatton-projects.co.uk/blog/do-i-need-a-structural-engineer-for-an-extension) explains what those cover.
## How we deal with it

Before we start an extension, we agree with the client and the designer who is applying for building control and by which route, and the inspection stages go into the programme. The person who priced the job is the one running it on site, so the inspector's questions get answered there and then rather than passed along a chain.

If you have drawings for an extension, send them over with the engineer's calculations if you have them. You'll get a price and a straight view on the building control route. More on how we work is on our [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) page.`
  },

  {
    slug: "party-wall-act-explained",
    title: "The Party Wall Act for homeowners: when you need to serve notice",
    seoTitle: "Party Wall Act: when you need to serve notice",
    summary: "The three situations where the Party Wall Act applies, when to serve notice, how surveyors and awards work, and how it fits into your building programme.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Regulations",
    readTime: "4 min",
    image: "images/didsbury-08-rear-complete.jpg",
    featured: false,
    body: `The Party Wall Act has a reputation it doesn't really deserve. People talk about it as if it gives the neighbours a veto. It doesn't. What it gives them is protection, and what it gives you is a clear process for doing work that affects their property.

The Party Wall etc. Act 1996 applies in England and Wales. What follows is a builder's summary of how it works in practice, not legal advice. The government publishes an explanatory booklet and example notices on GOV.UK, and a party wall surveyor can advise on your particular case.

## The three situations

The Act covers three kinds of work.

**1. Building a new wall on the boundary.** If you are building a new wall on the line between your land and your neighbour's, either astride it or right up against it on your side, you need to serve notice at least one month before work starts. An extension built hard up to the boundary is the usual example.

**2. Work to an existing party wall.** A party wall is one you share with the house next door, as in a semi or a terrace, and the Act also covers garden walls that stand astride the boundary. Cutting into a party wall to take a steel beam, underpinning it, raising it, or cutting away a chimney breast attached to it all need notice, at least two months before the work starts.

**3. Digging near the neighbour's building.** If you are excavating within 3 metres of a neighbour's building and your excavation will go deeper than their foundations, or within 6 metres and it will cut below a 45 degree line drawn down from the bottom of their foundations, you need to serve notice at least one month before. Extension foundations often do exactly this, and so do basements.

Those are minimum periods. Your neighbour can agree in writing to work starting sooner, but you can't assume they will.

## What happens after you serve notice

The notice goes to every owner of the neighbouring property. Where a house is let on a long lease, or a building is divided into flats, that can mean more than one person.

For work to a party wall, or excavation near their building, your neighbour can consent or dissent. If they don't reply within 14 days, the Act treats it as a dispute. That word puts people off, but a dispute under the Act simply means surveyors are appointed to settle how the work is done.

Either both sides agree on one surveyor, or each appoints their own and the two of them select a third in case they can't agree. The surveyors produce an award setting out what work will be done, how and when, usually with a schedule recording the condition of the neighbour's property before work starts. As the person having the work done, you normally pay the surveyors' reasonable fees.

> A dispute under the Act doesn't mean anyone has fallen out. It means the surveyors take over the paperwork, which is often the best outcome for everyone.

Even where a neighbour consents, I'd still have the condition of their side recorded with dated photographs before work starts. If a crack appears later, everyone wants to know whether it was there before.

## Getting the timing right

The Act is easy to leave too late. The notice periods are minimums, and if surveyors are involved, the award takes time on top. On an extension or a knock-through, it belongs in the programme alongside building control, not after it.

It also needs the design to be settled. Whether a beam bears into the party wall, or how deep the foundations go, comes out of the structural design. Serve notice on a design that then changes and you may need to serve again. Notices also don't stay valid indefinitely if the work doesn't start, so serving them years ahead doesn't help either.

The person having the work done, the building owner in the Act's language, is responsible for serving notice. Many people have a party wall surveyor prepare and serve it for them, which is usually money well spent.

## If notice isn't served

Starting notifiable work without notice is a mistake. Your neighbour can go to court to stop the work, which is expensive and slow to unwind. And without a record of their property's condition, every crack and sticking door becomes an argument about who caused it.

The Act also sits alongside everything else. It doesn't replace planning permission or building regulations approval, and neither of those replaces it.

## Where we fit in

We are the builder, not the party wall surveyor. Our part is to give the surveyors the structural drawings and method they need, build to the award, and keep the neighbours in the loop while we are on site. Structural knock-throughs are covered in more detail in [removing a load-bearing wall](https://www.tatton-projects.co.uk/blog/removing-a-load-bearing-wall), and basements, where the Act often applies, in [basement conversions in Hale and Bowdon](https://www.tatton-projects.co.uk/blog/basement-conversion-hale-bowdon).

If you send us your drawings, we'll tell you whether the work is likely to need party wall notices and how that affects the start date. More on how we work is on our [extension builders in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) page.`
  },

  {
    slug: "build-over-agreement-explained",
    title: "Building over a sewer: build-over agreements explained",
    seoTitle: "Build-over agreements: building over a sewer",
    summary: "When an extension needs water company consent to build over or near a public sewer, how to find out, what's involved, and what goes wrong if it's ignored.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Regulations",
    readTime: "4 min",
    image: "images/wilmslow-05-rear-after.jpg",
    featured: false,
    body: `Drains are the least glamorous thing on any extension drawing, and one of the likeliest to hold up a start date.

If a public sewer runs under the ground where your extension is going, or close to it, you need the water company's permission before you build. Across most of Greater Manchester and Cheshire that water company is United Utilities, though it is worth checking which one serves your address. This is a general guide. The water company's own current guidance is the one that counts.

## Is the pipe a public sewer?

This catches a lot of people out. The shared drains behind most rows of houses used to be private, and each owner was responsible for their share. In 2011, most shared drains, and drains running outside a property's boundary, were transferred to the water companies in England and Wales and became public sewers.

So the pipe running across the back of a semi or a terrace, picking up next door's kitchen and bathroom as well as yours, is very likely a public sewer now, even though it looks like any other drain. A drain that serves only your house, and stays inside your boundary until it reaches the sewer, is usually still yours.

The water company holds sewer records, and they are the first place to look. They are not complete, particularly for the pipes transferred in 2011, so the map is a starting point rather than the answer. Lifting the manhole covers, seeing which way everything flows and, where needed, a CCTV survey of the pipe will tell you what is actually there.

## When you need permission

United Utilities says you need its approval to build over or close to a public sewer, which usually means within 3 metres of it, even on your own land. Building control will also consult the water company. A building notice application generally isn't available when you are building over or close to a public sewer, so expect to be on the full plans route. There is more on that in [what building control inspects on an extension](https://www.tatton-projects.co.uk/blog/building-control-inspections-extension).

The process depends on the pipe. Some straightforward cases can go through a simpler route alongside building control. Larger or deeper sewers need a formal legal agreement with the water company. Some can't be built over at all, and the only option is to divert the sewer, which is a separate application, slower and considerably more expensive. Water companies are also generally reluctant to see a manhole end up inside an extension, so one in the way may need moving.

None of this is unusual. It just needs to be found early, because it can change the design, the cost and the start date.

> Find the drains before you finalise the drawings. A sewer under the extension is a design problem on paper and a programme problem on site.

## What it means for the build

Water companies often ask for a CCTV survey of the pipe before work starts, and sometimes again afterwards, so there is a record of its condition. If the pipe is in poor shape, it may be sensible, or required, to replace that length before building over it.

The foundations are then designed around the pipe. Depending on its depth and position, they may be taken down below it, or bridge over it on lintels or a reinforced beam so the weight of the extension doesn't bear on it. Access to the sewer has to be kept. All of this goes through the structural engineer and building control, and it is part of why the ground is one of the biggest variables in [what a house extension actually costs](https://www.tatton-projects.co.uk/blog/house-extension-cost-altrincham-cheshire).

## If it's ignored

Building over a public sewer without permission doesn't usually come to light until something goes wrong or the house is sold.

If the sewer fails, the water company has rights to get to it, and an extension sitting on top of a broken pipe is an expensive place to be standing. Who pays for what at that point is not a conversation you want to be having.

When you sell, the buyer's solicitor will normally order a drainage and water search, which asks about public sewers within the property and whether the water company has agreed to any building over them. A missing agreement then has to be sorted out after the event, often involving a CCTV survey and sometimes opening up, while the buyer waits.

## Find out early

I would much rather look at the drainage before the design is fixed than find it with the digger. If a build-over is needed, it goes into the programme alongside building control and any party wall notices, rather than surprising everyone halfway through.

If you're planning an extension, send us the drawings and, if you can, a photo of each manhole with the cover lifted. We'll tell you whether the drains are likely to need water company involvement and what that means for the cost. Our working rates are on the [cost guide](https://www.tatton-projects.co.uk/costs), and more on our extension work is on our [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) page.`
  },

  {
    slug: "provisional-sums-explained",
    title: "Provisional sums and PC sums: why a cheap quote can grow",
    seoTitle: "Provisional sums and PC sums explained",
    summary: "What provisional sums and PC sums are, why a quote full of them can look cheap and end up dear, and how to read a builder's quote before you sign it.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Advice",
    readTime: "4 min",
    image: "images/didsbury-kitchen-04-kitchen.jpg",
    featured: false,
    body: `Two quotes arrive for the same extension, and one is noticeably cheaper. Before celebrating, look for the lines marked PS or PC. That is often where the difference is hiding.

Both are allowances: amounts included in the price for something that hasn't been fully designed, chosen or uncovered yet. They are perfectly legitimate. Every builder uses them, and on some items there is no honest alternative. The trouble is that they are set by whoever writes the quote, and the lower they are set, the cheaper the quote looks.

## Provisional sums

A provisional sum is an allowance for work that can't be properly defined when the job is priced.

Foundations are the classic example. A builder can price foundations to a standard depth, but nobody knows what the ground is like until it is dug. If trees, clay or soft spots mean building control wants them deeper, the cost goes up, and no amount of careful estimating could have pinned that down in advance. A provisional sum for foundations is often the honest way to deal with it.

Other common ones are drainage alterations, repairs to existing structure that can only be assessed once it is opened up, and anything still waiting on a design, such as a feature staircase or a piece of bespoke joinery.

When the work is actually done, the provisional sum comes out and the real cost goes in. If the real cost is higher, you pay the difference.

## PC sums

A PC sum, short for prime cost, is an allowance for buying a specific item you haven't chosen yet. Tiles at a rate per square metre, sanitaryware, a kitchen, light fittings, door handles.

Usually a PC sum covers supply only, and the fitting is priced elsewhere in the quote. If you choose something that costs more than the allowance, the difference is added. If you choose something cheaper, it comes off.

The trap is that an allowance can quietly decide your specification for you. If the tile allowance only buys a basic tile, the large-format porcelain you had in mind is an extra before anyone has picked up a trowel, and it often costs more to lay as well.

> A provisional sum is a placeholder, not a price. The lower the placeholder, the cheaper the quote looks, and the bigger the bill when the real thing is chosen.

## How a cheap quote grows

The pattern usually goes like this. The quote has a modest allowance for the kitchen, a low rate per square metre for tiles, and foundations priced to the shallowest depth anyone could hope for. It wins the job. Then the kitchen the client actually wanted costs more than the allowance, the tiles chosen are well above the rate, and the foundations go deeper.

None of that is really a variation. It was always going to happen. It just wasn't in the number.

A **contingency** is something different again. It is money you set aside yourself for the genuinely unforeseen, and it should sit on top of the quote, not be hidden inside it.

## How to read a quote with allowances in it

- **List them.** Go through every quote and write down each provisional and PC sum with its amount.
- **Total them.** If a large share of the price is allowances, you don't really have a fixed price yet.
- **Ask what each one buys.** What kitchen does the kitchen allowance get you? Does it include worktops and appliances? What tile does the tile rate buy?
- **Ask how they're adjusted.** Will the builder add a margin to the actual cost? Is fitting included, or extra?
- **Level them across quotes.** If one builder allows much less for the kitchen than another, put the same figure into both before you compare. It's the only fair way to see which is cheaper.
- **Decide earlier.** Every item you choose before signing can be turned from an allowance into a fixed price.

I've written more about laying quotes side by side in [how to compare builders' quotes like for like](https://www.tatton-projects.co.uk/blog/how-to-compare-builders-quotes), and the wider questions to ask are in [eight questions to ask a builder before you sign](https://www.tatton-projects.co.uk/blog/questions-to-ask-a-builder-before-you-sign).

## Getting to a number you can hold

The best way to keep provisional sums down is to resolve the design before it is priced: fixed drawings, a structural design, and the main finishes chosen. What is left as a provisional sum should be the things that genuinely can't be known yet, like the ground, and each one should say what it covers and how it will be adjusted.

Our working rates are on the [cost guide](https://www.tatton-projects.co.uk/costs). Send us your drawings and specification, and we'll tell you which parts of the price can be fixed now, which can't yet, and why.`
  },

  {
    slug: "how-to-compare-builders-quotes",
    title: "How to compare builders' quotes like for like",
    seoTitle: "How to compare builders' quotes like for like",
    summary: "Scope, exclusions, prelims, VAT, programme and payment terms: how to lay builders' quotes side by side so you compare the same job, not just the totals.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Advice",
    readTime: "4 min",
    image: "images/didsbury-03-kitchen-hob.jpg",
    featured: false,
    body: `A builder's quote only means something next to another builder's quote once both are describing the same job. Most of the time they aren't, and the totals at the bottom are the least useful numbers on the page.

Here is how I'd compare them if I were the one paying.

## Make everyone price the same thing

The biggest cause of quotes that can't be compared is a loose brief. If three builders price from a sketch, each one fills the gaps differently. One assumes a mid-range kitchen, one assumes you're buying it yourself, and one hasn't thought about it at all.

Before you ask for prices, have:

- **Drawings** that are as complete as you can get them, ideally building regulations drawings rather than planning drawings
- **A structural design**, so everyone prices the same steel and the same foundations
- **A schedule of works** listing what is to be done room by room, including the dull items like making good, decorating and what happens to the garden
- **Your main finishes**, or at least a stated allowance for each one

Then ask every builder to price against the same schedule, line by line if possible. A builder who won't break a price down is making your job harder.

## Read the exclusions before the total

Every quote leaves things out. Some say so clearly. Some just don't mention them. Typical gaps include:

- Kitchen, flooring or sanitaryware supply
- Decoration
- Electrical work beyond the new space
- Making good and landscaping outside
- Building control, party wall and water company fees
- Asbestos removal, if any is found
- Skips, scaffolding or a temporary kitchen

List what each quote excludes, put a realistic figure against each gap, and add it back on. The order often changes.

> The cheapest quote is often just the one that has left the most out.

## Preliminaries, allowances and VAT

**Preliminaries** are the costs of running the site rather than building anything: supervision, scaffolding, welfare, skips, insurances, protection and setting up. Some builders itemise them. Others spread them across their rates. Very low prelims can mean less supervision, or a programme that assumes everything goes perfectly.

**Provisional and PC sums** are allowances for things not yet known or chosen, and they need levelling across quotes before any comparison is fair. I've covered how in [provisional sums and PC sums](https://www.tatton-projects.co.uk/blog/provisional-sums-explained).

**VAT** is easy to get wrong. Building work to an existing house, including an extension, is normally charged at the standard 20 per cent. Check whether each quote includes it. A builder who isn't VAT registered won't charge it, so make sure you are comparing like with like. New homes are treated differently, and your accountant can tell you how the rules apply to your project.

## Programme, payments and the contract

**Programme.** Ask each builder for a written programme with the main stages. A builder promising a much shorter programme than everyone else should be able to explain how.

**Payments.** Payment should follow the work, in clearly defined stages you can see on site. A large payment up front, other than for specific items with long lead times, is a warning sign.

**The final payment.** Check what is held back until the snags are done, and on what terms. There is more on that in [snagging an extension](https://www.tatton-projects.co.uk/blog/snagging-an-extension).

**Variations.** Ask how changes are priced and agreed. Every change should be priced in writing before it is carried out.

**The contract.** There should be a written contract, not a quote and a handshake.

## Laying it out, and a second opinion

A simple spreadsheet does the job. Your schedule of works down the side, one column per builder. Add rows for the exclusions you've priced, the levelled allowances, the prelims and the VAT. Then look at the totals again.

After that comes the part a spreadsheet can't do: who will actually run the job, what they have built before, and whether you can go and see it. Those questions are in [eight questions to ask a builder before you sign](https://www.tatton-projects.co.uk/blog/questions-to-ask-a-builder-before-you-sign).

Our working rates are on the [cost guide](https://www.tatton-projects.co.uk/costs), so you can sense-check any quote against them. If you send us the drawings and your schedule, you'll get a price you can lay alongside the others line by line, from the person who would run the job.`
  },

  {
    slug: "snagging-an-extension",
    title: "Snagging an extension: what to check before the final payment",
    seoTitle: "Snagging an extension before the final payment",
    summary: "A room-by-room snagging checklist for a finished extension, what practical completion means, how retention works, and the certificates you should collect.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Advice",
    readTime: "4 min",
    image: "images/didsbury-09-bathroom-brass.jpg",
    featured: false,
    body: `The last few weeks of an extension are when patience runs thinnest on both sides. The client has lived with dust for months and wants their house back. The builder wants to finish and be paid. A clear snag list, walked together, is what gets everyone over the line without falling out.

## Practical completion and snagging

Practical completion is the point at which the work is finished and you can use it, with only minor defects left. Snags are those defects: a door that catches, a missed patch of paint, a run of sealant that wants redoing.

Under many building contracts, practical completion matters for more than the snag list. It can be the point at which responsibility for insuring the works passes back to you, a defects period starts, and any retention is partly released. What it triggers depends on your contract, so read that clause before the day.

## Walk it room by room

Do it in daylight, with the lights on as well, and take your time. Look at walls and ceilings with the light raking across them, because that is when uneven plaster shows.

**Inside**

- Walls and ceilings: paint coverage, cracks at corners and junctions, uneven plaster
- Doors: open and close cleanly, latch properly, even gaps all round
- Windows and sliders: open, close and lock, run smoothly, keys handed over
- Floors: level where rooms meet, no hollow-sounding tiles, consistent grout and joints
- Kitchen: doors and drawers aligned, appliances working, worktop joints and sealant tidy
- Electrics: every socket, switch, light and extractor fan working
- Heating: every radiator or underfloor zone warming up and controllable
- Plumbing: hot and cold where they should be, wastes draining freely, no drips under sinks

**Outside**

- Roof edges, flashings and rooflights neat and sealed
- Gutters and downpipes connected and discharging where they should
- Brickwork or render clean, pointing complete
- Thresholds draining properly, with ground and paving kept below the damp-proof course
- Air bricks and vents clear
- Garden and paths made good to whatever was agreed

[image:didsbury-kitchen-01-crittall.jpg]
[caption:Didsbury: the crittall-style screen onto the garden, with a drainage channel along the threshold]

Expect a few fine cracks over the first heating season as new plaster and timber dry out. That's normal, and it's why decorating touch-ups are often left until the end of the defects period.

## The paperwork that should come with the keys

The snag list isn't finished until the paperwork is. Depending on the job, you should end up with:

- The building control **completion certificate**, or a final certificate from a private approver
- An **electrical installation certificate** for the new and altered circuits
- **Gas Safe** and commissioning paperwork, if the boiler or heating has changed
- A certificate for any **unvented hot water cylinder** fitted
- Certificates for **replacement windows** elsewhere in the house, where applicable
- The water company's sign-off, if the extension was **built over a public sewer**
- **Guarantees and manuals** for the roof covering, glazing, appliances and heating

If there was a party wall award, the surveyors will often want to check the neighbour's property against the schedule of condition at the end.

There is more on the inspections behind that completion certificate in [what building control inspects on an extension](https://www.tatton-projects.co.uk/blog/building-control-inspections-extension), and on sewers in [build-over agreements explained](https://www.tatton-projects.co.uk/blog/build-over-agreement-explained).

> Pay for the work that's done, and hold back a fair amount for what isn't. Withholding the whole final payment over a sticking door doesn't help anyone.

## Retention and the final payment

Some contracts hold back a small percentage of each payment, called retention, and release it in stages, typically part at practical completion and the rest at the end of the defects period. Many domestic contracts don't use retention, and the final payment does a similar job. Check which yours is.

Either way, the fair approach is the same. Agree the snag list in writing. Agree when each item will be done. Hold back an amount that genuinely reflects the outstanding work, and release it when the work is done. Holding back far more than the snags are worth sours the end of a job, and it may not be what your contract allows.

Anything that shows up after you've moved back in, like a door that swells in damp weather or a crack that opens up, goes on a list for the defects period rather than a phone call every time.

## How we finish a job

The person who prices our jobs is the person who runs them, so the snag walk is done with someone who knows every decision made along the way. You can see finished extensions, and what they came to, on our [work page](https://www.tatton-projects.co.uk/work).

If you're planning an extension, send us the drawings. You'll get a straight answer on price and programme from the person who would be on site. More on how we work is on our [extension builders in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) page.`
  },

  {
    slug: "writing-a-brief-for-your-architect",
    title: "Writing a brief for your architect: what to include",
    seoTitle: "How to Write an Architectural Brief",
    summary: "What to put in a brief for your architect: a real budget, how you live, must-haves, what you know about the house, and why to involve a builder early.",
    metaDescription: "How to write an architectural brief: a real budget, how you live, must-haves, what you know about the house, and why to involve a builder early.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Advice",
    readTime: "4 min",
    image: "images/wilmslow-01-before.jpg",
    featured: false,
    body: `An architect can only design to the brief you give them. Plenty of briefs are a list of rooms and a few photos saved from the internet. That's a start, but it leaves the architect guessing at the things that matter most.

A good brief doesn't need to be long. It needs to be honest, particularly about money.

## Start with the real budget

Give your architect a figure, and make it the total you can spend, not the build cost you hope for. A realistic total includes:

- The build itself
- VAT, normally 20 per cent on work to an existing house
- Professional fees: architect, structural engineer and anyone else you need
- Building control, and planning if it's needed
- Party wall surveyors and water company fees, if they apply
- A contingency for the unexpected
- Anything you're buying separately, such as furniture

Then ask them to design to it, and to tell you early if the brief and the budget don't fit. An architect who knows the real number is far more use to you than one who finds out when the tenders come back.

Our working rates per square metre are on the [cost guide](https://www.tatton-projects.co.uk/costs) and in [what a house extension actually costs](https://www.tatton-projects.co.uk/blog/house-extension-cost-altrincham-cheshire). They won't give you a price, but they will tell you whether your ambitions and your budget are roughly in the same place.

## Describe how you live, not just the rooms you want

Tell your architect:

- Who lives in the house now, and who might in five or ten years
- What a normal weekday morning looks like, and where it goes wrong
- How you cook, eat and entertain
- Who works from home, and whether they need a door that shuts
- Where coats, shoes, bags, bikes and the hoover are supposed to go
- What you like about the house as it is, and what you'd keep
- What annoys you about it every single day

Photos of spaces you like are useful, but say what you like about each one. "This kitchen" tells an architect much less than "the way the light comes in from above".

> Rooms are the answer. The brief should describe the question.

## Must-haves, nice-to-haves and won't-haves

Split your wish list into three columns. When the cost plan comes back and something has to give, your architect knows what to protect and what can go.

Put practical things in there as well as visual ones. How you want to heat the house, how much glazing you're comfortable with, whether you want underfloor heating, how much storage you need. These decisions shape the structure and the services, and they are far cheaper to make on paper than on site.

## Hand over what you already know

The house has a history, and the architect shouldn't have to discover it. Pass on:

- The title plan and deeds, including any covenants or rights of way
- The planning history, including any previous extensions
- Any surveys you have: measured, structural, drainage, trees
- Known problems such as damp, cracks or drains that block
- Whether you're in a conservation area, or attached to a neighbour
- Fixed dates you're working to, like a school year or a new arrival

The RIBA, the architects' professional body, calls this early part of a project Preparation and Briefing. It exists for a reason. Time spent here is the cheapest time in the whole project.

## Bring the builder in early

The other thing I'd put in a brief is when the builder gets involved. Too often a design is finished, detailed and approved before a contractor sees it. Then it comes back over budget and gets trimmed until it has lost whatever made it worth doing.

A builder looking at the scheme at concept stage can tell you what the structure is likely to involve, where the cost is concentrated, and whether the sequence works if you're living in the house. There is more on that in [what pre-construction is, and why it saves money](https://www.tatton-projects.co.uk/blog/pre-construction-services-explained).

[image:wilmslow-04-front-after.jpg]
[caption:Wilmslow: a 1930s red-brick house after the works, re-rendered, with new windows and an oak-framed porch]

If you have early sketches, or even just a brief and a budget, send them over with a few photos of the house. You'll get a straight answer from the person who would run the job, including whether the budget and the brief match. You can see what a whole-house remodel involves on our [Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house) project page.`
  },

  {
    slug: "cdm-regulations-for-homeowners",
    title: "CDM 2015 for homeowners: who is responsible for safety on your job?",
    seoTitle: "CDM 2015 for homeowners: who is responsible?",
    summary: "How the CDM 2015 regulations apply to work on your own home, where the client duties go, who the principal designer and contractor are, and what to expect.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Regulations",
    readTime: "4 min",
    image: "images/knutsford-04-scaffold.jpg",
    featured: false,
    body: `CDM 2015 sounds like something for office blocks and motorway bridges. It isn't only that. The Construction (Design and Management) Regulations 2015 apply to construction work of every size, including work on people's own homes.

The good news for homeowners is that most of the duties don't land on you. What matters is knowing where they do land, and making sure someone has actually picked them up.

This is a plain-English summary, not legal advice. The Health and Safety Executive publishes guidance for domestic clients on its website, and it is worth a read.

## Are you a domestic client?

Under CDM, a domestic client is someone having construction work done on their own home, or the home of a family member, that isn't connected with a business.

That covers most extensions and refurbishments to the house you live in. It doesn't cover a landlord doing up a property to let, or a developer building to sell. They are commercial clients, and the client duties stay with them.

## Where your duties go

Every client has duties under CDM: making suitable arrangements for managing the project, making sure the right people are appointed, and providing information. For a domestic client, the regulations pass those duties to someone else.

- **One contractor.** If only one contractor works on the project, the client duties pass to that contractor.
- **More than one contractor.** A principal designer and a principal contractor must be appointed. If you don't appoint them in writing, the designer in control of the pre-construction phase becomes the principal designer, and the contractor in control of the construction phase becomes the principal contractor. The client duties pass to the principal contractor.
- **By agreement.** You can instead agree in writing that the principal designer takes on the client duties.

One practical point. If you employ trades directly, say a builder for the shell, your own electrician and a separate kitchen fitter, you have more than one contractor. Make sure everyone knows who the principal contractor is.

> You don't have to manage safety on your own extension. You do need to know who is, and it should be written down.

## The paperwork to expect

**A construction phase plan.** Every project needs one before the construction phase starts. On a house extension it can be short and practical: who is in charge, the site rules, welfare arrangements, the main hazards such as excavations, working at height and demolition, and how the site is kept separate from the family.

**Pre-construction information.** Whoever holds the client duties should gather what is known about the house: drawings, surveys, services and anything hazardous. If your house was built before 2000, asbestos is a possibility, and it needs to be identified before walls and ceilings are opened up. Tell your contractor anything you know.

**A health and safety file.** On projects with more than one contractor, the principal designer prepares a file of information that will be useful for future work on the building, and it is handed to you at the end. Keep it with the deeds. Whoever works on the house next will be glad of it.

**Notification to the HSE.** Larger projects have to be notified to the HSE before work starts. The test is whether the construction work will last more than 30 working days with more than 20 workers on site at the same time at any point, or will exceed 500 person days. Many domestic jobs fall below that, but a big whole-house project can cross it. On a domestic project, it is for the contractor or principal contractor to deal with.

Designers have duties too. Your architect and engineer should be thinking about how what they draw can be built, used and maintained safely, not leaving it all to the builder.

## Living next to a building site

Plenty of people stay at home during an extension, and that is where CDM stops being paperwork. The construction phase plan should say where the site ends and the house begins, how deliveries and skips are handled, how scaffolding and excavations are made safe out of hours, and how children and pets are kept out. There is more on the day-to-day side in [living at home during an extension](https://www.tatton-projects.co.uk/blog/living-at-home-during-an-extension).

A note on names. Since 2023 the Building Regulations have had their own principal designer and principal contractor roles, introduced under the Building Safety Act. They share names with the CDM roles but do a different job, which is making sure the work complies with the Building Regulations. Often the same people fill both, but they are two separate sets of duties.

## Who does what on our jobs

On a domestic project where we are the only contractor or the principal contractor, the client duties under CDM are ours, and we treat them as part of the job: the construction phase plan, the site set-up, the welfare and the coordination of everyone on site. We are members of the Federation of Master Builders, hold Constructionline Gold, and are CITB and CSCS accredited.

If you're planning an extension or a new home, send us the drawings. Along with the price, we'll tell you who will hold which duties before anything starts on site. More on our work is on the [extension builders in Altrincham](https://www.tatton-projects.co.uk/extension-builders-altrincham) and [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) pages.`
  },

  {
    slug: "basement-conversion-hale-bowdon",
    title: "Basement conversions in Hale and Bowdon: what's involved",
    seoTitle: "Basement conversions in Hale and Bowdon",
    summary: "What a basement conversion in Hale or Bowdon involves: underpinning, waterproofing, services, escape, planning, party walls and the 2026 cost per sq m.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Basements",
    readTime: "4 min",
    image: "",
    featured: false,
    body: `When a house in Hale or Bowdon has run out of room to extend outwards, and sometimes out of planning goodwill too, the only direction left is down.

A basement can give you a cinema room, an office, a gym or a playroom without touching the garden. It is also one of the most technically demanding jobs you can do to a house, and the one where the price depends most on things nobody can see from the surface.

## What we built in Hale

Our Hale basement was a full conversion beneath an existing house: structural underpinning, tanking and waterproofing, services, and the finished rooms, a cinema room, a home office and a lounge. It is one of several basement projects we've carried out across Hale, Bowdon, Altrincham and Cheshire, and you can see it on our [site walkthroughs](https://www.tatton-projects.co.uk/walkthroughs) page.

The finished rooms are what people notice. The work that made them possible is mostly hidden, and it falls into three parts: holding the house up, keeping the water out, and making the space somewhere you'd want to spend time.

## Holding the house up

Lowering a floor or forming a new basement means taking the ground away from under the existing walls. Those walls have to be carried down onto new, deeper foundations. That is underpinning.

It is done in short sections, in a sequence set by the structural engineer, so that most of the wall is always sitting on undisturbed ground while each section is dug out and concreted. Temporary propping holds things in place where needed, a new floor slab goes in, and building control inspects as the work goes.

Spoil is the other practical issue. Every bucket of earth has to come out of the house and off the site, often through a single opening and a narrow side passage, and that shapes both the method and the programme.

If the walls being underpinned are shared with a neighbour, or the excavation comes close to their foundations, the Party Wall Act applies. Even detached houses on tighter plots can fall within its excavation rules. There is more on that in [the Party Wall Act for homeowners](https://www.tatton-projects.co.uk/blog/party-wall-act-explained).

## Keeping the water out

Waterproofing below ground is designed to a British Standard, BS 8102, which describes three types of protection:

- **Type A, barrier protection.** A tanking material applied to the walls and floor to hold water back.
- **Type B, structurally integral.** The concrete structure itself is designed to resist water.
- **Type C, drained protection.** A cavity membrane lets any water that gets through the structure run to a sump, where a pump removes it.

For living space, designers often combine two types so there is a second line of defence. A pumped system needs regular servicing and a plan for what happens if the power goes off, and that should be in your handover information.

How much water is in the ground, and how high it sits, changes the design considerably. It is one of the main reasons a basement can't be priced properly without a site investigation.

> Every basement is priced from a survey, because the most expensive part of it is the part nobody can see yet.

## Making it a room you'd want to sit in

A basement used as living space needs building regulations approval, and building control will look closely at a few things.

**Means of escape.** In a fire, people in a basement room need a safe way out, either through a suitable window or door to the outside or along a protected route. Resolve this early, because it can decide where lightwells and stairs go.

**Light and air.** Lightwells bring daylight in, and mechanical ventilation keeps the air fresh and the humidity down.

**Services.** Heating, electrics and data, plus drainage. A WC or shower below the level of the main drains needs a pumped system.

**Planning.** Converting an existing cellar with no change to the outside often doesn't need planning permission. Digging a new basement, enlarging one, or adding lightwells that change how the house looks may well need it. Much of Bowdon and parts of Hale sit in conservation areas, so check with Trafford Council before you assume anything. Our [builders in Bowdon](/builders-bowdon) page covers Bowdon's conservation areas.

## What it costs, and where to start

Our working figure for 2026 is **£3,000 to £5,000 per square metre** of basement floor area, excluding VAT, fees and abnormals. That makes it the most expensive floor of any house by a long way.

Where a project sits in that range depends on the depth, the water, how much of the house needs underpinning, how easily spoil can be got out, the party wall position and the finish. A cinema room is a different fit-out from a playroom.

Anyone who gives you a single figure for a basement before seeing the site is guessing. The full set of ranges is on our [cost guide](https://www.tatton-projects.co.uk/costs).

If you're thinking about a [basement conversion in Altrincham](/basement-conversions-altrincham), Hale, Bowdon or nearby, send us the address, any drawings you have, and photos of the existing cellar if there is one. We'll tell you whether it's realistic, and what needs investigating before anyone can give you a proper number. More on our work locally is on our [extension builders in Hale](https://www.tatton-projects.co.uk/extension-builders-hale) page.`
  },

  {
    slug: "self-build-custom-build-or-design-and-build",
    title: "Self-build, custom build or design and build: which route suits you?",
    seoTitle: "Self-build vs custom build vs design and build",
    summary: "What self-build, custom build and design and build really mean, where the risk sits on each route, and how much of your own time each one takes.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "New build",
    readTime: "5 min",
    image: "images/knutsford-06-front.jpg",
    featured: false,
    body: `People use these three terms as if they mean the same thing. They don't, and the difference has very little to do with the house itself. It's about who carries the risk at each stage, and how much of your own time the job is going to take.

So it's worth being clear about the routes before you commit to one.

## Self-build: you become the main contractor

In the everyday sense, self-build means you organise the build yourself. You buy the plot, appoint the architect and the structural engineer, get planning and building control approval, and then either manage the trades directly or do some of the work with your own hands.

The appeal is control, and the hope of saving the main contractor's margin. The catch is that you become the main contractor. You order the materials, book the scaffold, sequence the trades and chase the one who hasn't turned up. When the groundworker and the bricklayer blame each other for a level that's out, you are the one who sorts it.

Some people do this very well, usually those with time, a flexible job and some building experience. For most, the saving gets eaten by delays, wasted materials and paying twice for work that has to be redone.

> On a self-build, nobody else is responsible for the gaps between the trades. That is where most of the money goes.

In planning law and for the Community Infrastructure Levy, "self-build" is wider than this. Someone who commissions a builder to build a home they will live in usually counts too, which matters if you want the levy's self-build exemption. That exemption comes with conditions, including living in the house as your main home for a period afterwards, so check the detail with your council before you rely on it.

## Custom build: someone else takes on the land

Custom build sits in the middle. A developer or enabler provides the plot, usually with planning in place and access and services already brought to it. You choose the design within a set of rules, sometimes from a range of house types and sometimes with more freedom. The house is then built for you, either to a weathertight shell that you finish or all the way through.

You give up some design freedom, and you pay for the work someone else has done on the land. In return, the riskiest part, finding a plot and getting it through planning, is done before you commit.

Councils in England have to keep a register of people who want a self-build or custom build plot in their area. If you are looking for a plot, it's worth getting your name on it.

## Design and build: one contract for both

Design and build is a way of contracting, not a type of house. One contractor takes responsibility for finishing the design and for building it, under a single contract.

Usually the client's architect takes the design through planning and sets out in writing what the client wants, in a document often called the employer's requirements. The contractor then completes the technical design and builds to it. Sometimes the architect moves across to work for the contractor for the later stages, which is called novation.

The advantage is a single point of responsibility. If a detail doesn't work, there is no argument about whether it's a design problem or a building problem, because both belong to the contractor. You also tend to get a firm price earlier.

The trade-off is control. After contract, the detailed design decisions sit with the contractor. If the requirements are vague, the specification can drift towards whatever is easiest to build. The quality of the written brief decides how well this route works.

## The traditional route, and where the risk sits

There is also the route most people picture. Your architect designs the house fully, builders price it against complete drawings, and you appoint a main contractor to build what's drawn. How firm the price is depends on how complete the drawings are when they go out.

Side by side:

- **Self-build.** You carry the land, planning, design, cost and programme risk, and most of your spare time goes into the job.
- **Custom build.** The enabler has carried most of the land and planning risk. You choose within limits.
- **Traditional.** You carry the design risk, through your architect. The builder carries the risk of building to the price.
- **Design and build.** The contractor carries more of the design and cost risk after contract. You carry the risk of a weak brief.

VAT works differently too. A VAT-registered builder constructing a new home can generally zero-rate the work. If you buy the materials yourself, you pay VAT on them and reclaim it afterwards through HMRC's DIY housebuilders scheme, which has its own rules and deadline. Ask your accountant before you choose a route.

## Where we fit

We build one-off homes and small developments across Cheshire and Greater Manchester as the main contractor, and the person who prices the job runs it on site. If you own a plot and have an architect, we can price the drawings and build them under one contract. Our [Knutsford new build](https://www.tatton-projects.co.uk/work/knutsford-new-build) is the kind of job we mean: an empty plot taken through to a finished detached family home, signed off by building control and the warranty provider.

If you're still looking for land, our guide to [buying a building plot in Cheshire](https://www.tatton-projects.co.uk/blog/buying-a-building-plot-cheshire) covers what to check before you offer, and more about how we build is on our [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) page.

Send us a location and title plan and you'll get a free site appraisal back within five working days, covering what the land is worth and what it would cost to build out. If you already have drawings, send those, and you'll get a price from the person who would run the job.`
  },

  {
    slug: "buying-a-building-plot-cheshire",
    title: "Buying a building plot in Cheshire: what to check before you offer",
    seoTitle: "Buying a building plot: what to check first",
    summary: "The checks to make on a building plot in Cheshire before you offer: planning, conditions, services, access, ground, trees, covenants and the title.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Land",
    readTime: "5 min",
    image: "images/knutsford-01-plot.jpg",
    featured: false,
    body: `The price of a building plot is set by what can be built on it and what it will cost to get there. The selling agent will tell you plenty about the first half. The second half is down to you, and it's far cheaper to find out before you offer than after you've exchanged.

These are the checks I'd make on any plot in Cheshire or Greater Manchester. Your solicitor will handle the formal searches, but a lot of what follows is physical, and it's worth a builder's eye as well as a lawyer's.

## Planning: what has actually been granted

Read the decision notice and the approved drawings yourself, not the agent's description of them.

- **Outline or full.** Outline permission establishes the principle of a house on the site. The details, such as layout, appearance and scale, still need approval through reserved matters. Full permission approves a specific design. If you want a different house from the one approved, you'll need a new application or an amendment, and there's no guarantee you'll get it.
- **The expiry date.** Permissions lapse if work hasn't started in time. For a full permission it's usually three years from the decision, but the notice will state the date that applies.
- **Conditions.** Some conditions have to be discharged before any work starts, typically things like drainage, materials, levels or tree protection. Starting without discharging them can leave the permission exposed, so allow time for those applications.
- **Obligations.** Check for a Section 106 agreement and whether the council charges the Community Infrastructure Levy. CIL exemptions for self-builders exist, but they have to be applied for before work starts.

If the plot has no permission, you are buying a possibility rather than a plot, and the price should reflect that. Much of the countryside around Wilmslow, Knutsford, Prestbury and Alderley Edge is Green Belt, where new houses are tightly restricted. The council's local plan and its pre-application advice service are the places to start.

## Services and access

**Utilities.** Find out where the nearest electricity, water and, if you want it, gas connections are, and get quotes from the providers early. On a rural plot a long connection run can cost far more than people expect.

**Drainage.** Find out whether there's a public sewer within reach, and at a depth that lets the house drain to it by gravity. If not, you'll need a pump or a treatment plant, and discharging treated water has its own Environment Agency rules. Surface water will usually need a soakaway, which only works if the ground drains. If a public sewer crosses the plot, read our post on [build-over agreements](https://www.tatton-projects.co.uk/blog/build-over-agreement-explained).

**Access.** Check that the plot meets the public road directly, rather than across a strip of land owned by someone else. That strip, often called a ransom strip, can cost the owner of the plot dearly. If access is over a private drive, check the right of way covers a new house and construction traffic, and that the visibility at the junction can be achieved without land you don't own.

## The ground, the trees and what lives there

> A plot is worth what can be built on it, less what it costs to get there. The second half never appears in the brochure.

A site investigation, with trial pits or boreholes, tells you what the foundations will need to be. Clay, soft ground, made-up ground from previous uses and high water tables all push the cost up. Depending on where the plot is, a mining or brine search may be relevant, and your solicitor will know which searches apply.

Trees matter twice. A Tree Preservation Order or a conservation area can restrict what you remove, and on clay soils trees near the house, including neighbours' trees and ones recently felled, can mean much deeper foundations. A tree survey early on saves a redesign later.

Check the Environment Agency's flood maps, look for overhead lines and sewers crossing the plot, and walk the slope. An ecology survey may be needed too, particularly if there are old buildings that could hold bats, or ponds nearby.

## The title and the small print

Get the title register and title plan from HM Land Registry. Title plans usually show general boundaries rather than exact ones, so walk the boundary with the plan in your hand and see whether the fences agree with it.

Then read what's on the title:

- **Restrictive covenants**, such as a limit of one house on the land, or a requirement for someone's consent before you build
- **Easements and rights of way**, both the ones you need over other land and the ones neighbours have over yours, such as a drain or a footpath
- **Overage or clawback**, where a previous owner takes a share of any future increase in value

Your solicitor will advise on what each one means legally. What I look for is what each one means on site: where you can dig, where the drive can go, and whether the house on the drawings actually fits.

## Before you make an offer

Work out the build cost before you agree the land price, not after. A plot is only good value if the house you want can be built on it for a sum that makes sense.

Send us the location and the title plan, and within five working days you'll get a free site appraisal covering what the land is worth and what it would cost to build out. Our post on [residual land value](https://www.tatton-projects.co.uk/blog/residual-land-value-explained) explains how the land figure is worked out, and more about how we build one-off houses is on our [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) page.`
  },

  {
    slug: "structural-warranty-new-build",
    title: "Structural warranties on a new build: what they cover and why lenders want one",
    seoTitle: "Structural Warranty: What It Covers",
    summary: "What a ten-year structural warranty on a new home covers and what it doesn't, why mortgage lenders want one, and why to arrange it before you start.",
    metaDescription: "What a ten-year structural warranty on a new build covers and what it doesn't, why mortgage lenders want one, and why to arrange it before you start.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "New build",
    readTime: "4 min",
    image: "images/knutsford-02-shell.jpg",
    featured: false,
    body: `Of all the paperwork on a new house, the structural warranty is the one people tend to leave until last. It's also the one that can't be sorted out at the end.

Here is what a warranty is, what it does and doesn't do, and why it has to be in place before the first trench is dug. Policies vary between providers, so treat this as the general picture and read the wording of the one you're offered.

## What a structural warranty is

A structural warranty is an insurance-backed policy that covers a new home against certain defects for ten years after completion. It's issued by a specialist warranty provider, which sets its own technical standards and sends its surveyor to inspect the house while it's being built.

On most policies the cover comes in two parts. For the first couple of years, the builder is responsible for putting right defects that don't meet the provider's standards, and the provider usually steps in if the builder doesn't. For the rest of the ten years, the policy covers major structural defects, and claims go to the insurer.

It's worth being clear about what it isn't. It isn't building control. Building control checks the work against the building regulations and issues a completion certificate at the end. The warranty is separate, with its own inspections, its own standards and its own certificate, and you need both.

## What it covers, and what it doesn't

The core of the cover is the main structure: foundations, load-bearing walls, floors and the roof structure. Many policies also cover the parts of the outer envelope that keep the weather out. The exact list is in the policy wording, and that's where to look.

What it generally won't cover:

- Wear and tear, and problems caused by a lack of maintenance
- Minor shrinkage cracks, which are normal as a new house dries out
- Kitchens, appliances and boilers, which come with their own manufacturers' guarantees
- Gardens, fences and landscaping, in most cases
- Damage caused by later alterations that weren't part of the original build

> A warranty isn't a promise that nothing will go wrong. It's a safety net for the things that would be ruinous if they did.

## Why lenders want one

Mortgage lenders generally won't lend on a new home unless it has a structural warranty from a provider they accept. Some will accept a professional consultant's certificate instead, which is issued by an architect or surveyor who has monitored the build, but lenders vary on this and some won't accept one at all. Check with your lender before you decide which you're getting.

This matters even if you're paying cash. If you sell the house within the first ten years, your buyer's lender will be asking the same question, and a house without cover is harder to sell.

If you're building with a self-build mortgage that releases money in stages, the lender may want the warranty arranged before it releases the first payment. Ask early, so it doesn't hold up the start.

## Why it has to be arranged before you start

A warranty provider can only cover what its surveyor has seen. Once the foundations are poured and the drainage is backfilled, nobody can inspect them properly. Cover arranged after work has started, if a provider will offer it at all, is harder to get and more expensive.

In practice, the provider usually wants the site registered and the drawings reviewed before work begins. Its surveyor then inspects at key stages, typically including the foundations, the structure as it goes up and a final inspection at completion. The provider sets the stages, and the builder has to give notice so the visits happen before the work is covered up.

Some providers also require the builder to be registered with them, or approved by them, before they'll cover a house. If you're arranging the warranty yourself, ask the provider what they need from the builder. Ask too what the policy says about the builder stopping trading partway through the job, because policies differ on that.

The cost is usually based on the value of the house and the provider's view of the risk. It belongs in the budget from the start, alongside fees, building control and connections. Our post on [what it costs to build a house in Cheshire](https://www.tatton-projects.co.uk/blog/cost-to-build-a-house-cheshire) lists it with the other costs that sit outside the build rate.

## Getting it right on your build

Our [Knutsford new build](https://www.tatton-projects.co.uk/work/knutsford-new-build) went from an empty plot to a finished house signed off by both building control and the warranty provider. The stages those inspections fit around are set out in [from empty plot to keys](https://www.tatton-projects.co.uk/blog/new-build-construction-stages).

If you're planning a new home, send us the plot or the drawings. You'll get a straight answer on what the build costs and what sits around it, including the warranty, before you commit to anything. More about how we work is on our [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) page.`
  },

  {
    slug: "heat-pumps-and-mvhr-new-build",
    title: "Heat pumps and MVHR in a new build: what you need to know",
    seoTitle: "MVHR, Heat Pump & Underfloor Heating",
    summary: "Why heat pumps and MVHR work best when they're designed with the house: airtightness, underfloor heating, room for the plant and proper commissioning.",
    metaDescription: "MVHR with a heat pump and underfloor heating in a new build: why they work best designed with the house, airtightness, plant space and commissioning.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "New build",
    readTime: "5 min",
    image: "images/knutsford-07-gable.jpg",
    featured: false,
    body: `A heat pump and a mechanical ventilation system are two of the best things you can put in a new house, and two of the easiest to get wrong. Neither is complicated. Both depend on decisions made long before the installer arrives, and most of those decisions are about the house rather than the kit.

This isn't a guide to brands or models. It's what needs thinking about so that whichever you choose works properly.

## Build it tight, then ventilate it

New houses are built to be far more airtight than older ones, and they're air tested before building control will sign them off. That's good for heating bills, but the fresh air that used to leak in through gaps now has to be designed.

There are two broad ways to do that. One is trickle vents in the windows and extract fans in the kitchen and bathrooms. The other is mechanical ventilation with heat recovery, or MVHR. An MVHR unit draws stale air out of the kitchen, bathrooms and utility, supplies fresh air to the living rooms and bedrooms, and passes the two airstreams through a heat exchanger so the outgoing warmth heats the incoming air without the two mixing.

MVHR only earns its place in a house that is genuinely airtight. In a leaky house, air goes round the system rather than through it. That means the airtight layer has to be designed, and then protected through the whole build. Every cable, pipe and duct that passes through it has to be sealed, and the trades who make most of those holes arrive after the shell is finished.

> The air test doesn't really measure the walls. It measures every hole that every trade made in them afterwards.

## Design the heating and ventilation together, and early

The heat pump should be sized from a room-by-room heat loss calculation, not a rule of thumb. That calculation depends on the insulation, the glazing and the airtightness, so it can't be done properly until those are settled, and it should be revisited if they change.

MVHR needs duct routes. Ducts are bulky, they have to run between the unit and every room, and they have to cross the structure somewhere. If nobody plans those routes before the floor structure is designed, they end up boxed in below ceilings or fighting with steelwork and drainage. Open-web joists, which let ducts and pipes pass through the floor zone, are one common answer, but they have to be chosen at design stage.

Your energy assessor's calculations for building control will make assumptions about the heating, the ventilation and the air test result. What's built has to match them, so changes on site need to go back to the assessor.

Overheating is part of this as well. New homes have to meet the overheating requirements in the building regulations, which deal with glazing, orientation and how heat is got out of the house in summer. MVHR helps with fresh air, but it isn't air conditioning, and it won't cool a house with too much unshaded glass.

The energy rules for new homes have been tightening, and there are further changes in progress. Check what applies to your project with your energy assessor and building control when you apply, rather than relying on what a neighbour's house needed.

## Heat pumps and underfloor heating

Heat pumps work most efficiently when they're producing water at a lower temperature than a gas boiler would. That's why they pair so well with underfloor heating, which warms a large surface gently, or with radiators sized larger than you'd fit with a boiler.

A few things follow from that:

- **The screed** that the underfloor pipes sit in has to dry properly before floor finishes go down. It's a stage in the programme, not a gap in it.
- **Floor finishes** affect the output. Thick carpet and underlay, or thick timber boards, hold the heat back, so choose finishes with the heating designer rather than afterwards.
- **Controls** work differently. Heat pumps generally prefer to run steadily, and the control strategy should be set by the designer, not carried over from a boiler.
- **Hot water** usually comes from a cylinder rather than a combi, so the cylinder needs a home.

An air source unit needs an outside position with free airflow, away from bedroom windows and neighbours. A ground source system needs boreholes or trenches, which have to be dug before the landscaping, not after it.

## Room for the plant, and a proper handover

Allow space for the hot water cylinder, the heat pump controls, the underfloor manifolds and the MVHR unit, ideally together in a plant room or utility where they can be reached. An MVHR unit in a cold loft is possible, but the ducts need insulating and someone has to be able to get to it to change the filters.

Check the electrical supply early, too. A heat pump, an induction hob and an electric car charger together can need more capacity than a standard connection provides, and upgrades go through the local network operator.

At the end, both systems have to be commissioned. The ventilation is balanced and its airflows measured, the heat pump is set up and tested, and the results go to building control. Then someone needs to show you how it all works.

If you're planning a new home, send us the drawings or the plot, and you'll get a price for the build with the heating and ventilation in it from the person who would run the job. The order of work is set out in [from empty plot to keys](https://www.tatton-projects.co.uk/blog/new-build-construction-stages), and the build rates are on our [cost guide](https://www.tatton-projects.co.uk/costs). More on how we build is on our [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) page.`
  },

  {
    slug: "choosing-materials-cheshire-new-build",
    title: "Brick, flint, render or slate: choosing materials for a Cheshire new build",
    seoTitle: "Brick, Flint or Render? New Build Materials",
    summary: "Choosing brick, flint, render, slate and oak for a new house in Cheshire: what planners look for, how each behaves on site, and why to order early.",
    metaDescription: "Choosing brick, flint, render, slate and oak for a new house in Cheshire: what planners look for, how each behaves on site, and why to order early.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Design",
    readTime: "5 min",
    image: "images/knutsford-05-complete.jpg",
    featured: false,
    body: `The outside of a house belongs to the street as much as it belongs to you. That's why planners care about it, and why it deserves more thought than an afternoon with a box of brick samples.

This is how I'd approach the main choices on a new house in Cheshire, from what the council will be looking for to how each material behaves on site.

## What the planners are looking for

National planning policy asks for well-designed homes that are sympathetic to the character of the area. Councils publish their own design guidance, and conservation areas often have a written appraisal describing the buildings and materials that give them their character. Read whichever applies to your plot before your architect draws the elevations.

Cheshire's traditional palette is broad: red and orange brick, local sandstone in places, black-and-white timber framing on older buildings, and roofs of slate or clay tile. Rendered houses are common too, particularly from the inter-war years. A material from outside that palette isn't automatically refused, but expect to explain the choice in the application.

The choice isn't final when permission is granted, either. Planning permissions commonly include a condition requiring samples of the external materials to be submitted and approved before that part of the work starts. Placing a firm order before that approval is in is a gamble, so build it into the programme.

## Brick, flint and stone

Brick is the default for good reason. It's durable, it weathers well and there's a huge range of colour and texture. The mortar matters nearly as much as the brick: its colour and the profile of the joint change how a wall reads from the street.

A few practical points:

- **Blend the bricks.** Bricks vary from pack to pack, so they should be mixed from several packs as they're laid. Otherwise you get bands of colour across the wall.
- **Order enough, from one source.** Running short and topping up from a later batch is a common cause of a visible change halfway up an elevation.
- **Reclaimed brick** can look right next to older neighbours, but supply can be inconsistent, and not every reclaimed brick is suitable for an outside face. Check before you commit.

Our [Knutsford new build](https://www.tatton-projects.co.uk/work/knutsford-new-build) combined brick and flint elevations under a slate roof, with an oak porch.

[image:knutsford-06-front.jpg]
[caption:Knutsford — brick and flint elevations under a slate roof]

Flint is more often associated with the chalk country of southern and eastern England than with Cheshire, which is part of why it stands out here. It's usually laid in panels framed by brick at the corners and around openings, because flint on its own doesn't make a clean corner. It's skilled work and slower than brickwork, so find the labour and price it early.

Natural stone dressings, such as sills, heads and quoins, are another way to lift a brick elevation. Like flint, they're specialist work, and each piece may need cutting to size.

## Render

Render suits some streets better than brick, and it sits naturally alongside the rendered inter-war houses you find across Cheshire and south Manchester. On the [Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house), a 1930s detached, re-rendering was part of the remodel.

Modern through-coloured renders don't need painting in the way traditional sand and cement does, but they aren't maintenance-free. North-facing and shaded walls can streak or grow algae, and most problems come from the details rather than the render itself. Sills that throw water clear of the wall, proper drips and copings that overhang all make a difference to how a rendered house looks after a few winters.

## Slate, tile and oak

> The roof is often half of what you see from the street. It deserves as much thought as the walls.

**Roof coverings.** Natural slate, man-made slate, clay tiles and concrete tiles each have a minimum roof pitch set by the manufacturer, so the pitch on the drawings narrows the choice. Natural slate varies between quarries in colour, thickness and quality. Order enough for the whole roof from one source, plus spares for future repairs.

**Oak.** An oak porch suits a lot of houses in Cheshire. We built an oak-framed porch on the Wilmslow house, and the Knutsford house has an oak porch too. Green oak, which is oak used before it has fully dried, moves as it dries. Splits and shrinkage are normal and don't weaken it, but the joints and any glazing set into the frame have to be detailed to allow for that movement. Rain can also wash tannin out of new oak and stain stone or render below it, so think about what sits underneath.

[image:wilmslow-07-porch.jpg]
[caption:Wilmslow — the oak-framed porch]

## Samples, panels and ordering

Look at samples outside, in daylight, on the plot and next to the neighbouring houses. A brick that looks warm in a showroom can look very different in a Cheshire November. Where the planning condition asks for one, or where you're unsure, a sample panel built on site settles arguments before they become expensive.

Lead times vary by material and supplier. Specific bricks, natural slate and bespoke oak can all take longer to arrive than people expect, so once samples are approved, order early.

Send us your drawings or your planning approval and we'll price the house in the materials you've chosen, and tell you where the lead times and the specialist labour are likely to bite. More on how we build one-off homes is on our [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) page.`
  },

  {
    slug: "new-build-construction-stages",
    title: "From empty plot to keys: the stages of building a house",
    seoTitle: "Stages of Building a House in the UK",
    summary: "The stages of building a new house, from an empty plot to handover, using our Knutsford new build as the example: groundworks, frame, roof, fix, sign-off.",
    metaDescription: "The stages of building a house in the UK, plot to keys: groundworks, frame, roof, first and second fix and sign-off, shown on our Knutsford new build.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "New build",
    readTime: "4 min",
    image: "images/knutsford-03-frame.jpg",
    featured: false,
    body: `Our Knutsford new build started as an empty plot and finished as a detached family home, in brick and flint under a slate roof. Everything in between happened in broadly the same order it does on every house. Knowing that order makes it much easier to follow what your builder is doing, and to see why some decisions are needed long before they seem relevant.

I haven't put durations on any of this. They depend on the house, the ground, the weather and how quickly decisions get made, and anyone who gives you a programme without knowing those is guessing.

[image:knutsford-01-plot.jpg]
[caption:Knutsford — brickwork rising under scaffold]

## Before anyone digs

The first stage happens mostly on paper, and it decides how smoothly the rest goes.

- **Planning conditions** that have to be discharged before work starts are dealt with, and the Community Infrastructure Levy paperwork is submitted where the council charges it.
- **Building regulations approval** is in place, along with the structural engineer's design.
- **The structural warranty** is arranged and the site registered, because the warranty surveyor needs to see the foundations. Our post on [structural warranties](https://www.tatton-projects.co.uk/blog/structural-warranty-new-build) explains why.
- **Utility connections** are applied for. These can take longer to arrange than almost anything else on the job, so the applications go in early.
- **The site is set up**, with fencing, welfare facilities, storage, a safe access, and temporary power and water. The construction phase plan required under the CDM regulations is in place before work begins.

## Groundworks and drainage

The site is cleared and the house is set out from the drawings. Topsoil is stripped and usually kept for later, and the foundations are dug. Before any concrete goes in, the trenches are inspected, which is the first of several visits from building control and the warranty surveyor.

Below-ground drainage is laid, tested and inspected before it's backfilled. Then the ground floor goes in, either a concrete slab or a suspended floor, with the insulation and the membranes that keep ground moisture out.

At Knutsford, the groundworks and drainage were the first part of our scope. As on every house, this stage sets the levels and the quality for everything above it.

> The work you'll never see again once the groundworks are finished is the work most worth getting right.

## Frame, roof and weathertight

The structure goes up next. Depending on the design, that's masonry built course by course from scaffold, or a timber or steel frame erected and then clad. Floors go in as the walls rise, and the roof structure is built on top.

Once the roof covering is on, the house is watertight. Once the windows and external doors are in, it's weathertight, and that's the point where the inside work can begin in earnest. The order matters. Plaster and joinery don't belong in a building that the weather can still get into.

[image:knutsford-04-scaffold.jpg]
[caption:Knutsford — the house under scaffold during the build]

## First fix, finishes and sign-off

**First fix** is everything that goes inside the walls, floors and ceilings before they're closed up: electrical cables and back boxes, plumbing and heating pipework, ventilation ducts, and the carpentry for stud walls and door linings. This is when moving a socket or a light is cheap. Once the plaster is on, it isn't.

**Plastering** follows, and then the house needs time to dry.

**Second fix** brings it to life: sockets and switches, radiators or underfloor heating controls, sanitaryware, internal doors, skirting and architraves. The kitchen and bathrooms go in, then decoration and flooring.

**Outside**, the drives, paths and landscaping are finished and the drainage is connected. On Knutsford, our scope ran right through to the landscaping.

**Sign-off** comes last. The heating and ventilation are commissioned, the house is air tested, an Energy Performance Certificate is produced, and building control issues its completion certificate. The warranty provider makes its final inspection and issues its certificate. You should receive all of these at handover, along with the manuals and guarantees for everything installed.

## Starting your own

Every house differs in the detail, but not much in the order. If you understand the sequence, you'll know when you need to have chosen the kitchen, signed off the electrical layout or confirmed the floor finishes, and you'll avoid the most expensive kind of change: the one that undoes finished work.

You can see the finished [Knutsford new build](https://www.tatton-projects.co.uk/work/knutsford-new-build) on our work page, the ranges we work to are in [what it costs to build a house in Cheshire](https://www.tatton-projects.co.uk/blog/cost-to-build-a-house-cheshire), and more about how we build is on our [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) page.

If you have a plot, send us the location and the title plan for a free site appraisal within five working days. If you have drawings, send those and you'll get a price from the person who would run the job.`
  },

  {
    slug: "residual-land-value-explained",
    title: "What is your land worth? Residual land value explained",
    seoTitle: "Residual Land Value Explained, with Example",
    summary: "How developers work out what land is worth: the residual method, a simple illustration, and why small changes in sale prices or costs swing it so much.",
    metaDescription: "Residual land value: how developers work out what land is worth, backwards from the finished homes, with a worked example and why small changes swing it.",
    date: "2026-10-17",
    updated: "2026-12-13",
    author: "Dave Groom",
    category: "Land",
    readTime: "4 min",
    image: "images/knutsford-04-scaffold.jpg",
    featured: false,
    faqTitle: "Residual land value questions",
    faqs: [
      ["What is residual land value?", "What is left to pay for the land once the development costs and the developer's profit are taken off the gross development value, the price the finished homes would sell for. It is how developers work out what land is worth."],
      ["How do you calculate residual land value?", "Gross development value, minus development costs (build, fees, planning obligations and levies, warranty, connections, abnormals, finance, sales and legal costs, contingency), minus the developer's profit. The buyer's own purchase costs, such as stamp duty and legal fees, then reduce the price they can offer."],
      ["Why does land value for residential development swing so much?", "Because the land is the last line in the sum. In our illustration, a fall of less than 7 per cent in sale prices takes more than 40 per cent off the land value, and every £100,000 of extra cost comes straight off the land too."],
      ["Why do offers for the same development land differ?", "Each buyer assumes different sale prices, build costs, timescales and profit, and some have allowed for abnormals while others haven't looked yet. Ask what each offer assumes and what conditions it is subject to, such as planning, surveys or finance."]
    ],
    body: `Residual land value is what a developer can pay for land: the price the finished homes will sell for, minus every development cost and the developer's profit. Because the land is the last line in the sum, small changes in sale prices or build costs swing it hard. Below is the sum, an illustration and what it means for offers.

Land doesn't have a price in the way a house does. There's no row of comparable sales on the next street for a paddock with permission for four houses. What a developer will pay for it is worked out backwards, starting from the finished homes, and the method has a name: residual land value.

If you own land and you're thinking about selling it, developing it or entering a joint venture, this is the sum behind every offer you'll receive. Understanding it puts you in a much better position to judge them.

## The sum

At its simplest:

- **Gross development value (GDV)**, which is what the finished homes would sell for
- **minus the development costs**, meaning the build, professional fees, planning obligations and levies, the structural warranty, service connections, abnormals, finance, and sales and legal costs, plus a contingency
- **minus the developer's profit**, which is the return for taking the risk
- **equals the residual land value**, which is what's left to pay for the land

Two of those lines deserve a word. **Abnormals** are the costs specific to the site: poor ground, a long drainage run, a sloping plot, trees, contamination or difficult access. They're why two plots of the same size can be worth very different amounts. **Planning obligations and levies** cover any Section 106 contributions, the Community Infrastructure Levy where the council charges it and, on larger schemes, affordable housing. All of them come off the land value.

Out of the residual, the buyer also has to pay their own costs of buying the land, such as stamp duty and legal fees, so the price they can offer is lower again.

## An illustration, not a valuation

The figures below are hypothetical round numbers, chosen only to show how the sum works. They are an illustration, not a valuation, and they don't describe any real site.

Say a site has planning permission for four detached houses, each expected to sell for £750,000.

- GDV: £3,000,000
- Build costs: £1,600,000
- Fees, planning, warranty, connections and contingency: £300,000
- Finance, sales and legal costs: £200,000
- Developer's profit: £450,000
- **Residual land value: £450,000**

## Why the residual moves so much

The land value is what's left over at the bottom, so it moves much further than any of the numbers above it.

Keep everything else in the illustration the same and drop the sale price of each house by £50,000, to £700,000. The GDV falls by £200,000, and so does the land value, to £250,000. A fall of less than 7 per cent in sale prices has taken more than 40 per cent off what the land is worth.

The same happens with costs. Find £100,000 of extra foundations and drainage, and it comes straight off the land too. In practice the profit figure would move as well, because developers and lenders usually relate it to the value or cost of the scheme, but the principle holds.

> The residual is the last line in the sum, so every optimistic or pessimistic assumption above it lands on the land.

That's also why planning status matters so much. Land with a sound permission can be valued on what's actually approved. Land without one is valued on what might be approved, discounted for the risk and the time it takes to find out.

## Why offers for the same site differ

If you get several offers for the same land, they will rarely agree. Each buyer has assumed different sale prices, build costs, timescales and profit, and some will have allowed for the abnormals while others haven't looked yet.

An offer that's high because it ignores the ground conditions isn't really high. It tends to come down later, once the surveys are done, and that's a common source of frustration for landowners. When you compare offers, ask what each one has assumed and what conditions it's subject to, such as planning, surveys or finance. A slightly lower figure that has been properly worked through can be worth more than a higher one that hasn't.

## A number for your site

We buy sites, enter joint ventures with landowners or build out, and our housing developments run from 2 to 30 plots across Cheshire and Greater Manchester. Send us the location and the title plan, and within five working days you'll get a free site appraisal setting out the residual land value and the build cost.

If you're weighing up whether to sell or keep a share of the development, our post on [joint ventures for landowners](https://www.tatton-projects.co.uk/blog/joint-ventures-for-landowners) sets out the options. More on the schemes we build is on our [housing developments](https://www.tatton-projects.co.uk/housing-developments-cheshire) page, and the build rates we use are on our [cost guide](https://www.tatton-projects.co.uk/costs).`
  },

  {
    slug: "joint-ventures-for-landowners",
    title: "Joint ventures for landowners: keeping the development upside",
    seoTitle: "Property Joint Ventures for Landowners",
    summary: "Property joint ventures for landowners: how a JV compares with selling land or building out yourself, who carries the risk, and what to agree in writing.",
    metaDescription: "How a property joint venture works for a landowner: a JV vs selling land or building yourself, who carries the risk, and what to agree in writing first.",
    date: "2026-10-17",
    updated: "2026-12-13",
    author: "Dave Groom",
    category: "Land",
    readTime: "4 min",
    image: "",
    featured: false,
    faqTitle: "Property joint venture questions",
    faqs: [
      ["What is a joint venture in property development?", "An arrangement where a landowner contributes the land and a developer contributes the expertise to plan, build and sell the scheme, and the profit is shared. The landowner can earn more than the land value if the scheme goes well, and carries part of the risk if it does not."],
      ["How does a residential land development joint venture agreement work?", "The land goes in at an agreed value recorded at the start. The developer brings planning, design, building and sales, and sometimes funding. When the homes sell, the proceeds repay funding and costs, the land value is credited to the landowner as the agreement sets, and the rest of the profit is split."],
      ["What should a land development joint venture agreement cover?", "The land value and when you receive it, who funds what and who pays for overruns, how profit is defined and split, who decides what, what happens if planning is refused or the market falls, what security a lender takes, and how costs and sales are reported."],
      ["Is a joint venture better than selling land?", "Not always. A sale is simpler, the buyer takes the risk and you are paid at completion. A joint venture can return more, but you are paid later, often from sales at the end, and if there is development finance the lender will usually want security over the land."]
    ],
    body: `A property joint venture lets a landowner keep a share of the development profit instead of selling the land outright: you put in the land, a developer plans, builds and sells the homes, and the profit is split as agreed. You can earn more than the land value, but you are paid later and carry part of the risk.

If you sell land with planning permission, you take the land value and the developer takes the development profit. For many landowners that's the right trade: a clean sale, money in the bank and no exposure to the build. Some would rather keep a share of the upside, and are prepared to carry some of the risk to get it.

Below I've set out how the main routes work in practice, from the point of view of a builder that buys land, enters joint ventures and builds out schemes. It isn't legal or tax advice. On a land deal you need both, from advisers who act for you alone, before you sign anything.

## Three ways to deal with your land

**Sell it.** You get a price, the buyer takes the risk, and your involvement ends at completion. It's the simplest route and usually the lowest return. There are variations: a conditional contract that completes once planning is granted, or an option or promotion agreement, where a developer or land promoter takes on the cost of getting planning in return for the right to buy or a share of the sale. Each has its own terms on price, timing and who pays for what.

**Enter a joint venture.** You contribute the land, a developer contributes the expertise to plan, build and sell the scheme, and the profit is shared. You get more than the land value if the scheme goes well, and you carry part of the risk if it doesn't.

**Build it out yourself.** You keep all the profit and all the risk. You fund the scheme, appoint the designers and a contractor, and take the sales risk at the end. It suits landowners with finance, time and the appetite for it.

## How a joint venture typically works

There's no single standard form, and the detail is always negotiated. In general terms:

- The land goes into the venture at an agreed value, which is recorded at the start
- The developer brings planning, design, building, project management and sales, and sometimes some or all of the funding
- Development costs are paid out of the project, often with the help of development finance
- When the homes sell, the proceeds repay the funding and the costs, the agreed land value is credited to the landowner in whatever order the agreement sets, and the remaining profit is split in the agreed proportions

The venture might be a straightforward contract between the two parties, or a separate company or partnership set up for the scheme. Which structure is right depends on the scheme, the funding and the tax position of each party.

Two consequences are worth understanding before you start. First, you're paid later than on a sale, often from the sales at the end. Second, if the scheme uses development finance, the lender will usually want security over the land. If the project goes badly, your land is part of what's at risk.

> A joint venture is only as good as the agreement behind it. The time to settle what happens when things go wrong is before anything has gone wrong.

## What has to be agreed in writing

- The value given to the land, and when and how you receive it
- Who funds what, and who pays if costs overrun
- How profit is defined, which costs come off first, and how it's split
- Who makes which decisions, and what happens if you disagree
- What happens if planning is refused, the market falls or one party wants out
- What security any lender takes, and over what
- How information is shared, so you can see costs and sales as they happen

None of these are unusual questions, and a developer who is reluctant to put the answers in writing is telling you something.

## Tax and legal: take your own advice

How land is held, and how a deal is structured, can make a large difference to how your share is taxed. Depending on the arrangement, the same money might be treated as a capital gain or as income, and stamp duty land tax and VAT can also come into it. These are questions for a tax adviser who understands land, not for a builder and not for the other side's advisers.

The same goes for the agreement itself. Have it drawn up or reviewed by a solicitor who acts only for you, and give them enough time to do it properly.

## Talking it through

We buy sites outright, enter joint ventures with landowners, and build out schemes. Which of those makes sense depends on the site, the planning position and what you want from it.

Send us the location and the title plan. Within five working days you'll get a free site appraisal setting out the residual land value and the build cost, which is the starting point for comparing a sale with a joint venture or building it out. Our post on [residual land value](https://www.tatton-projects.co.uk/blog/residual-land-value-explained) explains how that figure is worked out, the build rates we use are on our [cost guide](https://www.tatton-projects.co.uk/costs), and more about the schemes we build is on our [housing developments](https://www.tatton-projects.co.uk/housing-developments-cheshire) page.`
  },

  {
    slug: "replacement-dwellings-cheshire",
    title: "Replacement dwellings explained: knocking down and rebuilding a house",
    seoTitle: "Replacement Dwelling: Knock Down and Rebuild",
    summary: "A replacement dwelling explained: when to knock down and rebuild, how planners and the Green Belt size test treat it, VAT, and 2026 build costs.",
    metaDescription: "A replacement dwelling needs planning, and in the Green Belt it can't be materially larger. When to rebuild, VAT, and 2026 costs from £2,000/sq m.",
    date: "2026-10-17",
    updated: "2026-12-08",
    author: "Dave Groom",
    category: "New build",
    readTime: "5 min",
    image: "",
    featured: false,
    faqTitle: "Replacement dwelling questions",
    faqs: [
      ["What is a replacement dwelling?", "A new house built in place of an existing one that is demolished, usually on the same plot. It needs planning permission and is judged much like any new house: size, height, position on the plot, design and the effect on neighbours."],
      ["Does a replacement dwelling need planning permission?", "Yes. Demolishing a house in a conservation area generally needs permission in its own right, a bat survey is usually needed before demolition, and most councils offer paid pre-application advice, which is usually money well spent on a larger replacement."],
      ["How big can a replacement dwelling be in the Green Belt?", "National policy accepts a replacement in the Green Belt in principle if it is in the same use and not materially larger than the house it replaces. Councils set out their own approach in their local plans, looking at floor area, height, volume and how the bulk is spread."],
      ["Is a replacement dwelling zero-rated for VAT?", "Generally, where the old house is demolished completely to ground level and a new one built, a VAT-registered builder can zero-rate the work. If part of the old house is kept, it may be standard-rated at 20 per cent. HMRC's VAT Notice 708 sets out the rules; check with your accountant."],
      ["What does a replacement dwelling cost to build?", "On our published 2026 rates, a new house built to a good standard is £2,000 to £2,600 per sq m, with demolition and clearance on top, excluding VAT. A whole-house refurbishment runs £1,400 to £2,800 per sq m, so the two can be closer than people expect."]
    ],
    body: `A replacement dwelling is a new house built in place of one that is knocked down, usually on the same plot. It needs planning permission, and in the Green Belt it must not be materially larger than the house it replaces. On our 2026 rates a good-standard new build is £2,000 to £2,600 per sq m, plus demolition.

Sometimes the best thing about a house is the plot it's standing on. A good-sized garden, a quiet road, a view, and a house that's tired, poorly built or simply the wrong shape for how people live now.

That's when the idea of knocking it down and starting again comes up. It's a bigger decision than an extension, with its own planning, tax and practical issues. This is a builder's summary of how it tends to work, not planning or tax advice, and the specifics depend on your council and your circumstances.

## Why rebuild rather than extend

Sometimes the existing house simply isn't worth keeping. The structure is poor, the layout can't be fixed without moving most of the walls, or bringing an old house anywhere near new-build standards of insulation and airtightness would mean rebuilding most of it anyway.

The numbers can be closer than people expect. On our published 2026 rates, excluding VAT, a whole-house refurbishment runs at £1,400 to £2,800 per sq m, and new floor area added as an extension at £2,400 to £3,600 per sq m. A new house built to a good standard is £2,000 to £2,600 per sq m, with demolition and clearance on top. Those ranges overlap, and on a house that needs everything doing, a rebuild can come out close to a deep remodel before you even look at VAT.

The other side deserves a fair hearing. Our [Wilmslow house](https://www.tatton-projects.co.uk/work/wilmslow-house) was a 1930s detached that we extended front and rear and completely re-serviced, keeping the house rather than replacing it. Keeping a house avoids demolition, keeps whatever character it has, and is often a simpler planning conversation. The right answer depends on the house, not on a rule.

## How planners look at a replacement

A replacement house needs planning permission. The council will look at it much as it would any new house: its size and height, where it sits on the plot, its design and materials, and its effect on neighbours through overlooking, loss of light or sheer bulk. A replacement that's noticeably bigger than the house it replaces will get the closest attention.

A few things often come up:

- **Bats.** Older houses, particularly their roof spaces, can be home to bats, which are protected. A survey is usually needed before demolition, and some surveys can only be carried out at certain times of year, so start early.
- **Conservation areas.** Demolishing a house in a conservation area generally needs planning permission in its own right, and the council will want to understand why the existing building doesn't contribute to the area.
- **Trees.** A bigger footprint, or a new position on the plot, can bring the house closer to protected trees.

Most councils offer pre-application advice for a fee. On a replacement dwelling, especially a larger one, it's usually money well spent.

## Green Belt: the size question

Much of the countryside around Wilmslow, Knutsford, Prestbury and Alderley Edge is Green Belt, and there the size of the new house becomes the central question.

National planning policy treats replacing a building in the Green Belt as acceptable in principle, provided the new building is in the same use and not materially larger than the one it replaces. What counts as materially larger is a judgement, and councils set out their own approach in their local plans. Floor area matters, but so do height, volume and how the bulk is spread across the site.

> In the Green Belt, the house you're allowed to build is measured against the house that's already there. Don't knock that one down until you know what replaces it.

That's meant literally. Don't demolish the existing house before you have permission for the new one, and talk to your planning consultant before removing outbuildings or extensions, in case they matter to the comparison. Permitted development rights are often removed from the new house by condition, so later extensions may need a planning application.

## VAT, CIL and the practical side

**VAT.** Where the old house is demolished completely to ground level and a new one is built, the work is generally treated as building a new dwelling, which a VAT-registered builder can zero-rate. If part of the old house is kept standing, the project may instead be treated as alteration or extension, which carries the standard 20 per cent, though there are narrow exceptions. HMRC's VAT Notice 708 sets out the rules. Get your accountant's view before your design keeps any part of the old structure.

**CIL.** Where the council charges the Community Infrastructure Levy, a replacement can be liable on the extra floor space. Existing floor space that has been lawfully in use can usually be offset, and a self-build exemption may be available. Either way, the forms need to be in before work starts.

**Demolition.** An asbestos survey is needed before demolition, the services have to be disconnected safely, and the council needs formal notice of a demolition under the Building Act, which is separate from planning. If the house is attached to a neighbour's, the [Party Wall Act](https://www.tatton-projects.co.uk/blog/party-wall-act-explained) will apply.

**Living elsewhere.** Unlike most extensions, a rebuild means moving out for the whole build. Rent or temporary accommodation belongs in the budget.

## Where to start

Send us the address, some photographs and anything you have on the planning history. You'll get a straight answer from the person who would run the job on what a rebuild costs compared with refurbishing and extending, and on who you'll need on the planning side. More about our one-off homes is on our [new build homes in Cheshire](https://www.tatton-projects.co.uk/new-build-homes-cheshire) page, and the costs that sit around the build rate are covered in [what it costs to build a house in Cheshire](https://www.tatton-projects.co.uk/blog/cost-to-build-a-house-cheshire).`
  },

  {
    slug: "pre-construction-services-explained",
    title: "What pre-construction is, and why it saves money",
    seoTitle: "Preconstruction Services Explained (UK)",
    summary: "What happens before a builder starts on site: surveys, design development, a cost plan, procurement, programme and a risk register, and why it pays.",
    metaDescription: "Preconstruction services explained: surveys, design development, cost planning, procurement, programme and a risk register, before a builder starts.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Advice",
    readTime: "4 min",
    image: "images/wilmslow-02-during.jpg",
    featured: false,
    body: `The cheapest place to change a building is on paper. Every decision moved from the site to the drawing board saves money, and pre-construction is simply the name for the work that makes that happen.

It's the stage between a design that has planning permission and a builder starting on site. On a well-run project it's where the risks are found, the price is firmed up and the programme is made realistic. On a poorly run one it's skipped, and the same problems are found later, at site rates, with everybody waiting.

## Find out what's actually there

Most of the expensive surprises on a building job were sitting there all along. Surveys are how you find them before they turn into variations.

Depending on the job, that means some of these:

- **A measured or topographical survey**, so the drawings match the building or the plot
- **A site investigation**, with trial pits or boreholes, to confirm the foundation design
- **A drainage survey**, often by CCTV, to show where the drains run and what state they're in
- **A utilities search** for what's buried under the site
- **An asbestos survey** before refurbishment or demolition work disturbs the fabric of an existing building
- **A survey of the existing structure**, and on commercial jobs the existing mechanical and electrical plant, which is often the biggest unknown on an office floor
- **Tree and ecology surveys**, where planning or the site calls for them

## Design development: making it buildable

Planning drawings show what a building looks like. They don't show how it goes together. Between planning and construction, the design is taken through to technical drawings, the stage the RIBA Plan of Work calls Stage 4, where the structure, services and details are resolved.

This is where a builder's input earns its keep. Is the steel sized and split so it can actually be got into the building? Do the drainage and the foundations clash? Will that window match a standard product, or does it need making specially? Does the ventilation have a route? Those questions take an hour at a desk. On site they cost time and a variation.

The more that's decided at this stage, the fewer provisional sums are left in the price. Our post on [provisional sums](https://www.tatton-projects.co.uk/blog/provisional-sums-explained) explains why that matters.

## The cost plan and buying the job

A cost plan breaks the budget down by element: substructure, frame, roof, windows and doors, internal walls, finishes, services, external works and preliminaries. It's first prepared from early drawings and then updated as the design develops, so you know at each stage whether the design is still inside the budget.

When it isn't, there are two kinds of response. One is value engineering in the proper sense: getting the same result for less, by simplifying a detail, changing a specification nobody will notice, or reordering the work. The other is cutting things out. Both have their place, but you should know which one is being proposed.

Procurement runs alongside. The work is split into packages, each package is priced by the specialists who will do it against the developed design, and long-lead items are identified and ordered early. Structural steel, windows and glazing, bespoke joinery and, on commercial jobs, major plant can all take longer to arrive than people expect.

> A change made on a drawing costs an hour. The same change made after the walls are up costs the walls.

## The programme and the risk register

A realistic programme sets out the sequence of the work, the lead-in for each package and, just as importantly, the dates by which you need to make decisions. In my experience late decisions are one of the most common causes of delay, and a programme that shows them in advance makes them far easier to hit. In an occupied building, the programme also sets out the phasing, as I covered in [how to fit out a building without closing it](https://www.tatton-projects.co.uk/blog/building-around-a-business-that-cannot-close).

A risk register is a simple list: what could go wrong, how likely it is, what it would cost, who is responsible for dealing with it, and what's being done about it. Ground conditions, the existing structure, utility connection dates, party wall matters, planning conditions and lead times are the usual entries. A risk with a name against it is far more likely to be dealt with than one everybody has noticed and nobody owns.

There's a legal side too. Under the CDM Regulations, pre-construction information has to be passed to the designers and contractors, and a construction phase plan has to be drawn up before work starts. Our post on [CDM for homeowners](https://www.tatton-projects.co.uk/blog/cdm-regulations-for-homeowners) explains who does what on a domestic job.

## Getting the benefit on your job

On our jobs, the person who prices the work is the person who runs it on site, so what's learned in pre-construction isn't lost in a handover between an estimator and a site manager.

Send us your drawings, your plot or your office floor. For a plot, a location and title plan gets you a free site appraisal within five working days. For an office floor, we'll do a free feasibility appraisal. For drawings, you'll get a price, and a straight answer on what still needs resolving before that price can be firm. The rates we work to are on our [cost guide](https://www.tatton-projects.co.uk/costs).`
  },

  {
    slug: "cat-a-plus-fit-out-explained",
    title: "Cat A+ and plug-and-play offices: what landlords are offering and why",
    seoTitle: "Cat A Fit Out: What's Included and Cost",
    summary: "What a Cat A+ or plug-and-play office floor includes, how it goes beyond a Cat A fit out, what to check before you pay for one, and our 2026 cost per sq ft.",
    metaDescription: "A Cat A fit out is the landlord's base finish: raised floor, ceilings, lighting, HVAC and fire detection. 2026 cost £45–£70/sq ft. Cat A+ explained.",
    date: "2026-10-17",
    updated: "2026-12-06",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "4 min",
    image: "images/stockport-office-03-openplan.jpg",
    faqTitle: "Questions about Cat A fit outs",
    faqs: [
      ["What is a Cat A fit out?", "The landlord's base finish for an office floor: raised floor, suspended ceilings, lighting, heating and cooling, fire detection and finished surfaces. It leaves a clean, open floor ready for a tenant's own Cat B fit-out, which is explained on our [Cat A and Cat B fit-out](/cat-a-cat-b-fit-out) page."],
      ["What does a Cat A office fit out cost?", "Our published 2026 range is £45 to £70 per sq ft for a Cat A refresh, or roughly £480 to £750 per square metre, excluding VAT and loose furniture. Working around an occupied building typically adds 10 to 25 per cent. The metric rates are in [office fit out costs per square metre](/blog/office-construction-cost-per-square-metre)."],
      ["What is the difference between Cat A and Cat A+?", "Cat A+ is the landlord doing part of the Cat B in advance, such as meeting rooms, a tea point and floor finishes. There is no fixed definition, so ask for the list of what is included."],
      ["Who pays for a Cat A fit out?", "Usually the landlord, because Cat A is what makes the floor lettable. The tenant then pays for the Cat B on top, unless the lease agrees otherwise."],
      ["Who carries out Cat A fit out works in Manchester?", "Tatton Projects delivers Cat A and Cat B office fit-out across Manchester and the North West, priced and run on site by the same person. More is on our [office fit-out in Manchester](/office-fit-out-manchester) page."]
    ],
    featured: false,
    body: `A Cat A fit out is the landlord's base finish that makes an empty office floor lettable: raised floor, suspended ceilings, lighting, heating and cooling, fire detection and finished surfaces. As a 2026 guide, a Cat A refresh runs £45 to £70 per sq ft, before VAT. Cat A+ goes further, adding meeting rooms, a tea point and sometimes furniture.

Cat A used to be the end of a landlord's job. Raised floor, suspended ceilings, lighting, basic services, fire detection and finished surfaces. A clean, empty floor, and the tenant took it from there.

Some landlords now go further before a floor is marketed. They put in a few meeting rooms, a tea point and floor finishes, and sometimes the furniture and the Wi-Fi as well, so a tenant can sign and move in without running a fit-out of their own. Agents call it Cat A+, plug-and-play or fitted space. It is worth understanding, because it changes who pays for what and who is left holding the risk.

## Where Cat A+ sits

The two established terms are simple enough. **Cat A** is the landlord's base finish that makes a floor lettable. **Cat B** is the tenant's fit-out on top of it: layout, partitions, meeting rooms, kitchens, joinery, lighting and branding. There is more on both on our [Cat A and Cat B fit-out](https://www.tatton-projects.co.uk/cat-a-cat-b-fit-out) page.

Cat A+ is the landlord doing part of the Cat B in advance, without knowing who the tenant will be. There is no fixed definition, so one landlord's Cat A+ is a carpet and a kitchenette while another's is a furnished floor with the broadband live. Always ask for the list.

A typical Cat A+ includes some or all of:

- A few meeting rooms or a single boardroom, usually against the core
- A tea point or kitchen, with breakout seating
- Floor finishes throughout rather than bare raised floor
- Power and data to desk positions, sometimes with network equipment and Wi-Fi
- Loose furniture, in the fully furnished version

## Why landlords are doing it

Plenty of occupiers don't want to run a fit-out, or fund one up front. A smaller business on a shorter lease may not want the capital cost of a Cat B, the time it takes, or the job of managing it. A floor they can move straight into is easier to say yes to.

For the landlord, the hope is a shorter void and a stronger letting. The cost of the work is usually expected to come back through the rent, or it is simply treated as the price of letting the floor at all.

> A Cat A+ fit-out is a bet that the next tenant will want roughly what you've built. The design job is to make that bet as safe as possible.

## Building it so it doesn't get ripped out

The risk of fitting out for an unknown tenant is obvious. If the tenant who signs wants a different layout, some of what you paid for goes in a skip. So the brief for a Cat A+ floor is different from a normal Cat B.

**Keep the rooms near the core.** Meeting rooms and the tea point placed against the core leave the window side open, which is where most tenants want to plan their own desks.

**Put the kitchen where the drainage is.** A tea point needs water and waste. Siting it near existing drainage keeps it simple to build and avoids long runs under the floor.

**Use partitions that can move.** Demountable or system partitions can be reconfigured or taken out far more cleanly than plasterboard on studs.

**Keep the finishes neutral and hard-wearing.** The tenant's brand goes on top. The landlord's job is a good-quality base.

**Size the services sensibly.** Every enclosed room needs cooling, fresh air and controls of its own. Design for sensible use, not for one imagined tenant.

## What tenants should check

If you're the one taking a Cat A+ floor, read the lease with the fit-out in mind. Who owns the fit-out and the furniture? Who maintains and repairs it during the term? What condition do you have to hand it back in? Those answers vary from deal to deal, and they are questions for your solicitor or surveyor before you sign.

It is also worth asking how easily you can change things. A plug-and-play floor that suits you on day one may need altering a few years in, and that usually means going back to the landlord for consent.

## What it costs, and where to start

Our published 2026 ranges are £45 to £70 per sq ft for a Cat A refresh and £70 to £110 for a standard Cat B, excluding VAT and loose furniture. We don't publish a separate band for Cat A+, because the specification varies too much from one floor to the next. It has to be priced from the list of what is going in. The full ranges are on our [cost guide](https://www.tatton-projects.co.uk/costs).

If you're a landlord weighing up Cat A or Cat A+ on an empty floor, send us the floor plan and a few photos. We'll do a free feasibility appraisal and tell you what each option would cost, and what we would leave out. There is more on getting a vacant floor ready in [refurbishing an office floor to let it faster](https://www.tatton-projects.co.uk/blog/refurbishing-an-office-to-let).`
  },

  {
    slug: "licence-to-alter-office-fit-out",
    title: "Licence to alter: what tenants need before an office fit-out",
    seoTitle: "Tenant Fit Out and Licence to Alter",
    summary: "Most office leases need the landlord's written consent before a fit-out. What a licence to alter is, what landlords ask to see, and what to watch for.",
    metaDescription: "A tenant fit out needs the landlord's written consent first. What a licence to alter is, what landlords ask to see, and what tenants should watch for.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "4 min",
    image: "images/sentric-14-acoustic-wall.jpg",
    featured: false,
    body: `If you lease your office, you almost certainly can't start a fit-out just because you've chosen a contractor and agreed a price. The lease will usually require the landlord's written consent first, and for anything beyond minor works that consent normally comes as a formal document called a licence to alter.

It is a common reason for a fit-out start date to slip, and usually because it was started too late. This is how it looks from the builder's side. The legal side is for your solicitor, and you should take their advice on your own lease and licence before you sign anything.

## Start with the lease

Your lease will have a clause dealing with alterations. Broadly, leases tend to sort work into three groups: things you can do without asking, things you can do with the landlord's consent, and things you can't do at all. Internal, non-structural work such as demountable partitions is sometimes allowed without formal consent, or with a lighter process. Anything touching the structure, the outside of the building or the shared services is usually treated more strictly.

Every lease is worded differently, and the wording matters. Ask your solicitor which group your proposed works fall into before you spend money on detailed design.

## What the landlord will want to see

The landlord, or more often their building surveyor and M&E consultant, will review your proposals before consent is given. Expect to provide some or all of:

- Existing and proposed floor layouts
- A reflected ceiling plan showing lights, grilles, detectors and any sprinkler heads
- Mechanical and electrical drawings, and how you're connecting into the building's systems
- Partition, door and glazing details, including any fire-rated elements
- How the works affect the building's fire strategy and escape routes
- A method statement and programme
- Your contractor's details and insurance certificates

Many buildings also have a fit-out guide. It sets out working hours, when noisy work is allowed, deliveries, use of the lifts, permits for hot works, and sometimes which specialists must be used for connections to the landlord's fire alarm or building management system. Read it early, because it affects the price as much as the programme.

It is also common for the tenant to pay the landlord's reasonable costs of dealing with the application, including their surveyor's and solicitor's fees. Check what your lease says and put it in the budget.

> The people reviewing a licence application are there to protect the building. The clearer the information you give them, the quicker it comes back.

## Reinstatement: the clause to read twice

A licence to alter will usually say what happens to your alterations when the lease ends. Often the landlord can require you to remove them and put the floor back as it was. Sometimes the landlord decides at the end whether they want the fit-out out or left in.

That clause has a real cost attached, usually years later, when your mind is on your next move. It should shape how the fit-out is designed now. There is more on that in [plan your exit when you fit in](https://www.tatton-projects.co.uk/blog/dilapidations-and-fit-out).

## Keeping it off the critical path

Landlord consent doesn't replace any other approval. Depending on the works, you may also need building regulations approval, particularly where the layout changes escape routes or fire separation. External changes, such as signage or plant on the roof, may need planning permission or advertisement consent. Your designer or the council can tell you what applies.

Beyond that, a few habits keep the licence from holding up the start:

**Start early.** Get the layout and the M&E principles far enough along to submit, then submit. Detailed design can carry on in parallel.

**Send a complete package.** A lot of delays come from questions going back and forth. A complete, well-drawn submission answers them in advance.

**Price with the fit-out guide in hand.** Out-of-hours working, nominated specialists and lift restrictions all cost money. A quote that hasn't seen the guide hasn't priced them.

**Raise it at lease stage.** If you're taking new space, talk to your solicitor about the fit-out while the lease terms are still being agreed, not afterwards.


Landlords usually want the Building Regulations completion certificate at the end. [Does an office fit-out need Building Regulations approval?](https://www.tatton-projects.co.uk/blog/office-fit-out-building-regulations) explains how that sign-off works.
## Where we come in

On office fit-outs we provide the method statements, programme and insurance details landlords ask for, and we work with your designer on the drawings the landlord's surveyor needs to see. Send us the floor plan, your proposed layout and the building's fit-out guide if there is one, and we'll tell you what the landlord is likely to want and what the guide means for price and programme. Our [office fit-out in Manchester](https://www.tatton-projects.co.uk/office-fit-out-manchester) page has more on how we run commercial jobs, and our rates are in [what an office fit-out costs per square foot](https://www.tatton-projects.co.uk/blog/office-fit-out-cost-per-square-foot-manchester).`
  },

  {
    slug: "dilapidations-and-fit-out",
    title: "Plan your exit when you fit in: dilapidations and office fit-out",
    seoTitle: "Dilapidations and office fit-out: plan your exit",
    summary: "The cheapest time to deal with dilapidations is before the fit-out starts: record the condition, know your reinstatement terms, and design for removal.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "4 min",
    image: "images/sentric-11-pods.jpg",
    featured: false,
    body: `A fit-out is designed for the day you move in. The lease also has something to say about the day you move out, and that is usually when the bill for it arrives.

At the end of a commercial lease, the landlord can usually claim for breaches of the tenant's obligations: repair, decoration, and removing alterations if the lease or licence requires it. That claim is what people mean by dilapidations. The details depend entirely on your lease and your licence to alter, so take advice from your solicitor or a building surveyor on your own position. What I can tell you is what makes the difference from the builder's side, and most of it happens before the fit-out starts.

## Record what you were given

Before you take the floor, get its condition properly recorded. A schedule of condition is a written and photographic record of the premises at the start of the lease: ceilings, floors, walls, windows, toilets, and the state and working order of the building services you're taking on.

How much that record protects you depends on how the lease is worded, which is another question for your solicitor. Without one, though, you are relying on memory and a few phone photos when the conversation comes round, possibly many years later.

Do it before the fit-out starts. Once the partitions are up and the carpet is down, the original condition can't be photographed again.

> The original condition of the floor is evidence. Once your fit-out is in, it's gone.

## Know what you'll have to take out

Read the reinstatement wording in your lease and licence (there is more on licences in [licence to alter: what tenants need before an office fit-out](https://www.tatton-projects.co.uk/blog/licence-to-alter-office-fit-out)). Typically it says whether your alterations must come out at the end, or whether the landlord gets to choose at the time.

If there is a real chance that everything comes out, design for that from the start.

## Designing a fit-out that comes out cleanly

None of this means a plainer fit-out. It means making choices that are easier to reverse.

**Partitions.** Demountable or system partitions come down far more cleanly than plasterboard on studs, and some can be reused. Where a room needs a partition taken up to the slab for sound, that's fine, but record it, because it will need making good.

**Ceilings.** Work with the landlord's ceiling grid rather than cutting it about. If tiles, light fittings or grilles are taken down, store them or record exactly what was there, so reinstatement means putting things back rather than buying them new.

**Mechanical and electrical.** Every fan coil moved, every grille added and every circuit altered should be on the as-built drawings at handover. Reinstating M&E without a record of what changed is slow and expensive.

**Floors.** Use floor boxes that fit the existing raised floor, and carpet tiles rather than glued-down finishes where the specification allows. Be wary of anything bonded or fixed into the landlord's floor.

**Joinery.** Design feature joinery to be unbolted rather than demolished. Good joinery can sometimes come with you.

**Free-standing over built-in.** Booths, pods and furniture that stand on their own leave nothing behind. Our sister company [SiloPod](https://www.silopod.co.uk) specialises in acoustic office pods.

## Keep the paperwork together

The handover pack from your fit-out matters more at the end of the lease than at the start. Keep the as-built drawings, the operation and maintenance manuals, the certificates, the licence to alter and the schedule of condition in one place, somewhere that survives an office move and a change of office manager.

## When the lease is ending

If the end of the lease is coming up, take advice early. A surveyor can tell you what the landlord is likely to claim for, and a contractor can price what the reinstatement would actually involve. We price end-of-lease strip-out and reinstatement as well as fit-out.

Send us the lease plan, the licence drawings and photos of the floor as it is now, and you'll get a clear scope and price for putting it back. If you're at the start rather than the end, send us your proposed layout and we'll point out anything that will be hard to take out later. Our rates are on the [cost guide](https://www.tatton-projects.co.uk/costs), and our [Cat A and Cat B fit-out](https://www.tatton-projects.co.uk/cat-a-cat-b-fit-out) page covers both ends of the job.`
  },

  {
    slug: "office-m-and-e-explained",
    title: "Why mechanical and electrical is the biggest line in an office fit-out",
    seoTitle: "Why M&E is the biggest cost in an office fit-out",
    summary: "On a typical Cat B, M&E is about 36 per cent of the cost. What it covers, why it's easy to under-price, and how to check the building's plant first.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Cost",
    readTime: "4 min",
    image: "images/stockport-04-desks.jpg",
    featured: false,
    body: `Take a typical Cat B office fit-out at £110 per square foot. On the split we publish, about 36 per cent of that goes on mechanical and electrical work, roughly £40 of every £110. Partitions, doors and glazing come to about 15 per cent, and ceilings and lighting about 12. M&E is the biggest line by a distance.

It is also the part of the job clients see least. Nobody walks into a finished office and admires the fan coil units. But it is where quotes differ most, and where a cheap price has usually missed something. The wider ranges are in [what an office fit-out costs per square foot](https://www.tatton-projects.co.uk/blog/office-fit-out-cost-per-square-foot-manchester).

## What M&E actually covers

Between them, the two trades cover most of what makes a floor usable rather than just finished.

**Mechanical** typically includes:

- Heating and cooling, usually fan coil units or a VRF system in the ceiling
- Fresh air supply and extract, including toilets and kitchens
- Controls, and connections into the building management system
- Water and drainage to tea points and kitchens

**Electrical** typically includes:

- Distribution from the incoming supply to the boards serving your floor
- Small power: floor boxes, sockets, and power to desks, screens and kitchens
- Alterations to the fire alarm and emergency lighting
- Containment for data, access control and AV, and often the data cabling itself

Lighting has its own line in our split, alongside the ceilings.

## Why it costs what it does

**Every layout change touches it.** A floor designed for open plan has its cooling and air laid out for open plan. Put a meeting room in, and that room needs its own temperature control, enough fresh air for a room full of people, and its own detection. Multiply that by every room on the plan.

**Rooms full of people need more.** Meeting rooms, boardrooms and training rooms hold more people per square metre than open plan, so they need more cooling and more fresh air. That often means extra units, not just moved ones.

**It is specialist work with a design behind it.** M&E is designed, installed, tested and commissioned by specialists, and the design has to work with the landlord's systems. In a leased building it is usually reviewed by the landlord's own consultant before work starts.

**Testing and certification are part of the job.** Electrical installation certificates, fire alarm and emergency lighting certificates, and air conditioning commissioning records all come at the end. They take time, and they are not optional.

> The drawing shows you where the meeting rooms go. It doesn't tell you whether the air conditioning can cope with them.

## Survey the plant before you price the floor

The most useful thing you can do before fixing a fit-out budget is find out what the building's services can actually do. A survey should look at:

- The age and condition of the heating and cooling plant, and how it has been maintained
- The capacity of the incoming electrical supply and the boards on your floor
- How fresh air reaches the floor, and how much of it
- Whether the fire alarm and controls can take the changes, and who is allowed to work on them
- What drawings and maintenance records the landlord can provide

Plant near the end of its life, or a supply already close to its limit, can change the cost of a fit-out more than any finish on the drawing. Far better to find that out before you sign the lease than after.

## Reading an M&E price

When you compare quotes, look hard at the M&E. Is it a measured price against a design, or a provisional sum? Who is responsible for the design? Are testing, commissioning and certification included? Are the builder's works, the holes, access panels and making good, in the price or assumed to be someone else's? Where one quote is noticeably cheaper than the others, the difference is usually here. There is more on allowances in [provisional sums explained](https://www.tatton-projects.co.uk/blog/provisional-sums-explained).

On our [Stockport service centre](https://www.tatton-projects.co.uk/work/stockport-service-centre) fit-out, more than ninety staffed positions came back online in batches, each one powered, cabled, screened and tested before anyone sat down at it. That only works when the M&E is planned in detail from the start.

[image:stockport-06-openplan.jpg]
[caption:Stockport service centre: numbered service positions beside the public waiting area]

## Get the services checked first

If you have a floor in mind, send us the address, the floor plan and whatever the landlord has on the building's services. We'll do a free feasibility appraisal, look at what is there, and tell you what the M&E is likely to involve before you commit to a budget.`
  },

  {
    slug: "office-acoustics-booths-and-pods",
    title: "Acoustics in the modern office: booths, pods and meeting rooms",
    seoTitle: "Office acoustics: booths, pods and meeting rooms",
    summary: "Why open-plan offices get noisy, what booths, pods and meeting rooms each solve, and the ceiling void problem that lets sound over a new partition.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "4 min",
    image: "images/sentric-01-lounge.jpg",
    featured: false,
    body: `When people are unhappy with a new office, it is rarely the colour of the carpet. More often it is the noise: the phone call you can hear across the floor, or the meeting room where everyone outside can follow the conversation.

Acoustics tends to get treated as a finishing touch. It should be planned with the layout, because most of the fixes are cheap at design stage and expensive afterwards.

## Three different problems

It helps to separate what you're trying to solve, because each problem has a different answer.

**General noise in open plan.** Hard floors, glass and exposed soffits reflect sound, so the whole floor gets louder. The answer is absorption: acoustic ceiling tiles, wall panels, soft finishes, and a layout that keeps the noisy areas away from the quiet ones.

**Somewhere to take a call or concentrate.** That is what booths and pods are for.

**Conversations that must stay private.** Interviews, HR meetings, board meetings and client calls need a properly built room, not a piece of furniture.

## Booths and pods

They often get lumped together, but they do different jobs.

A **booth** is high-backed, open-fronted seating. It cuts down noise and visual distraction and gives people somewhere to sit away from their desk, but it isn't private. On the Sentric Music fit-out in Liverpool we put in high-back acoustic booths, with acoustic panels on the wall beside them.

[image:sentric-09-lighting.jpg]
[caption:Sentric Music, Liverpool: high-back booths beside a wall of acoustic panels]

A **pod** is an enclosed, free-standing room with a door, its own lighting and its own ventilation. It is the better answer for phone and video calls. Because it stands on its own, it can be moved when the layout changes, or taken with you when the lease ends, which helps with [dilapidations](https://www.tatton-projects.co.uk/blog/dilapidations-and-fit-out). Our sister company [SiloPod](https://www.silopod.co.uk) specialises in acoustic office pods.

Pods still need planning in. They need power, space around them for air and access, and an enclosed pod may affect how the floor's fire detection and any sprinklers cover that space. Check with whoever is responsible for the building's fire strategy before you order.

## Meeting rooms and the gap above the ceiling

This is where a lot of new offices go wrong.

In most offices, partitions stop at the suspended ceiling. Above it is an open void running across the floor. Sound goes up through the ceiling tiles of one room, across the void and down into the next. You can build a heavy, well-sealed partition and still have the conversation drift straight over the top. That indirect path is called flanking, and it is why the laboratory rating on a partition datasheet is rarely what you get on site.

The fixes are well established:

- Take the partition up to the slab, or fit an acoustic barrier in the ceiling void above the partition line
- Deal with ductwork that runs between rooms, which carries sound as well as air, using attenuators where needed
- Seal around every pipe, cable and duct that passes through the partition or the barrier
- Fit acoustic seals to doors, including at the bottom
- Avoid sockets and boxes back to back on either side of the same partition
- Use glazing with an acoustic specification where meeting rooms are glazed

> On site, the weakest path sets the result. A partition is only as good as the ceiling above it and the door in it.

Operable walls, which let one large room become two smaller ones, follow the same rule. The boardroom at Sentric has one. However good the panels, an operable wall also depends on what is above its track, so the ceiling void along that line needs closing off too, or the sound simply goes over the top.

## Getting it right first time

All of this is far cheaper to design in than to retrofit. Barriers in the void and seals around services are routine work while the ceiling is open. Once the ceiling is closed and the room is in use, the same work means disruption, access panels and making good.

If you have a layout, send it to us with a note of which rooms need to be private and how your team uses the floor. We'll tell you what it will take to make those rooms work and price it as part of the fit-out. You can see what we built on the [Sentric Music fit-out](https://www.tatton-projects.co.uk/work/sentric-music), and there is more on how we approach the tenant's fit-out on our [Cat A and Cat B fit-out](https://www.tatton-projects.co.uk/cat-a-cat-b-fit-out) page.`
  },

  {
    slug: "design-and-build-or-traditional-fit-out",
    title: "Design and build or traditional: choosing how to procure a fit-out",
    seoTitle: "Design and Build vs Traditional Procurement",
    summary: "How traditional and design and build procurement work for a fit-out, who carries the design risk, and what each route does for cost certainty.",
    metaDescription: "Design and build vs traditional procurement for a fit-out: who carries the design risk, how each route works, and what each does for cost certainty.",
    date: "2026-10-17",
    updated: "2026-12-13",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "3 min",
    image: "images/stockport-office-03-openplan.jpg",
    featured: false,
    faqTitle: "Design and build procurement questions",
    faqs: [
      ["What is design and build procurement?", "You appoint one contractor to design and build the work. You set out what you need in a brief, often called the employer's requirements, and the contractor develops the design and delivers it for an agreed price, so one party is responsible for both design and construction."],
      ["What is the difference between design and build and traditional procurement?", "Under traditional procurement you appoint the designers directly, they design in full, and contractors price the same drawings; design errors generally land with the client. Under design and build one contractor designs and builds, giving an earlier price and start but less control over the detail."],
      ["Which gives better cost certainty, design and build or traditional?", "Neither on its own. Cost certainty comes from how complete the design is when the price is agreed and how often it changes afterwards. Changes cost money under every contract."],
      ["What is novation in design and build?", "A hybrid where the client's designer takes the scheme to a set stage and is then transferred to the contractor to finish it. Another hybrid is two-stage tendering, where a contractor joins early to help with cost and buildability before the final price is fixed."]
    ],
    body: `Design and build procurement means one contractor designs and builds the fit-out for an agreed price; traditional means you appoint designers to design in full and contractors price their drawings. Design and build gives one point of responsibility and an earlier start; traditional gives design control and like-for-like prices. Neither guarantees cost certainty.

Before anyone draws a meeting room, there is a decision that shapes the rest of the job: who is responsible for the design, and who carries the risk if it is wrong.

That is what people mean by the procurement route. For office fit-out there are two main routes, traditional and design and build, plus some hybrids in between. Neither is better in every case. They suit different clients, buildings and timescales.

## Traditional

You appoint the designers directly: usually an interior designer or architect, an M&E consultant, and often a cost consultant. They design the fit-out in full. Contractors then price the same drawings and specification, and the one you choose builds what is drawn.

**What it gives you.** Control over the design, and a designer working only for you. Prices that are genuinely comparable, because every contractor has priced the same information.

**What it costs you.** Time, because the design has to be finished before it goes out to price. And risk: if the drawings have a gap, a clash or an error, that generally lands with the client and comes back as a variation. The contractor built what was drawn.

## Design and build

You appoint one contractor to design and build the fit-out. You set out what you need in a brief, often called the employer's requirements, and the contractor develops the design and delivers it for an agreed price.

**What it gives you.** One party responsible for both design and construction, so when something doesn't work there is no argument about whose fault it is. An earlier price, and usually an earlier start, because design and procurement overlap.

**What it costs you.** Some control over the detail. The contractor designs to meet your requirements, and anything you didn't ask for clearly can end up met in the cheapest way that still complies. Your requirements need writing carefully, and you may want your own adviser checking the design as it develops.

> Cost certainty doesn't come from the procurement route. It comes from how complete the design is when the price is agreed, and how often it changes afterwards.

## The hybrids

In practice, many fit-outs sit somewhere between the two. A client's designer might take the scheme to a set stage and then be transferred to the contractor to finish it, which is known as novation. Or a contractor might be brought in early, on a two-stage basis, to help with cost and buildability before the final price is fixed.

Standard contract forms exist for these routes. The JCT, for example, publishes separate contracts for traditional and design and build procurement. Which one fits your job is a question for your adviser.

## Choosing a route

Some honest pointers:

- **If design control matters most** and you have the time, traditional with a good designer suits you.
- **If speed and one point of responsibility matter most**, design and build is usually the stronger option.
- **If the building is occupied or the services are complicated**, get a contractor's input early, whichever route you take. Phasing, out-of-hours work and the condition of the existing M&E are hard to price properly from drawings alone.
- **If you expect to change your mind**, no route protects your budget. Changes cost money under every contract.

Whichever route you choose, find out who will actually run the job on site. At Tatton, the person who prices the job runs it.

## Where to start

Before you choose a route, it is worth knowing whether the floor and the budget fit together at all. We'll do a free feasibility appraisal on any office floor and tell you what it is likely to cost and what to watch for in the building. Send us the floor plan and your brief, however rough. Our rates are on the [cost guide](https://www.tatton-projects.co.uk/costs), there is more on how we run commercial jobs on our [office fit-out in Manchester](https://www.tatton-projects.co.uk/office-fit-out-manchester) page, and the order of events on site is in [how an office fit-out runs](https://www.tatton-projects.co.uk/blog/how-an-office-fit-out-runs).`
  },

  {
    slug: "how-an-office-fit-out-runs",
    title: "How an office fit-out runs, from survey to handover",
    seoTitle: "Office fit-out process: from survey to handover",
    summary: "The stages of an office fit-out in the order they happen: survey, consents, strip-out, first and second fix, then commissioning and handover.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "4 min",
    image: "images/stockport-04-desks.jpg",
    featured: false,
    body: `From the corridor, an office fit-out looks like chaos: ceiling tiles out, cables hanging, a dozen trades in one space. From the inside it runs in a fixed order, and when things go wrong it is usually because a stage was done out of turn.

This is that order. I've left durations out on purpose, because they depend on the size of the floor, the building and how quickly decisions get made. The sequence itself changes very little.

## Before anything is built

**Survey and feasibility.** A measured survey of the floor, and a look at the building's services: heating and cooling, power, fresh air, fire alarm and drainage. This is where you find out whether the floor can do what you want, and roughly what it will cost. We do this as a free feasibility appraisal.

**Design and cost plan.** The layout is developed, the specification set and the M&E designed to suit. Alongside it sits a cost plan, broken down element by element. The decisions that matter most to the budget are made here, and this is the cheapest time to change your mind.

**Consents.** The landlord's [licence to alter](https://www.tatton-projects.co.uk/blog/licence-to-alter-office-fit-out) if you're a tenant, building regulations approval where the works need it, and a check on how the fit-out affects the building's fire strategy.

**Health and safety planning.** Under the CDM Regulations 2015, a commercial client has duties of its own. Where more than one contractor will work on the project, the client must appoint a principal designer and a principal contractor, and a construction phase plan has to be in place before work starts on site. The HSE publishes guidance for clients, and it is worth reading.

**Ordering long-lead items.** Glazed partitions, air conditioning units, bespoke joinery and feature lighting can take a while to arrive. They are ordered as soon as the design is fixed, so they turn up when the site needs them.

## On site

**Protection and strip-out.** Common parts, lifts and routes are protected, then the existing fit-out comes out. In a building old enough to contain asbestos, the areas being worked on need a refurbishment and demolition asbestos survey before anything is disturbed.

**First fix.** The work that ends up hidden. M&E goes into the ceiling void and the floor, partition frames go up and containment for cabling goes in. Inspections happen now, while everything is still visible, including checks on fire stopping.

**Close-up.** Partitions are boarded and ceilings closed. After this, getting back into the void is slow and disruptive, so nothing should be closed until it has been checked.

**Second fix.** Light fittings, sockets, grilles, doors, glazing and joinery go in.

**Finishes.** Decoration, then flooring last, so it isn't damaged by everything else.

> What's behind the ceiling has to be finished and checked before the tiles go in. Closing up early is where a lot of fit-out problems start.

## Commissioning and handover

**Testing and commissioning.** The air conditioning is commissioned and balanced, the electrics tested and certified, the fire alarm and emergency lighting tested, and building control signs off its part where it was involved.

**Snagging.** We walk the floor with the client, list everything that isn't right, and put it right.

**Handover.** You get the as-built drawings, the operation and maintenance manuals and the certificates, and someone shows you how the controls work. Furniture and IT usually go in around this point, and they need their own slot in the programme rather than being squeezed in at the end.

## If the building stays open

Everything above assumes an empty floor. If your business is staying in occupation, the order changes. The floor is done zone by zone, and each zone has to come back into use complete before the next one starts. That is covered in [how to fit out a building without closing it](https://www.tatton-projects.co.uk/blog/building-around-a-business-that-cannot-close).

## Starting with your floor

Send us the floor plan, the address and a short brief, and we'll start where every job starts: with a look at the floor and the building's services. You'll get a straight answer from the person who would run the job. Our rates are on the [cost guide](https://www.tatton-projects.co.uk/costs), and there is more on the work itself on our [Cat A and Cat B fit-out](https://www.tatton-projects.co.uk/cat-a-cat-b-fit-out) page.`
  },

  {
    slug: "sentric-music-cat-b-fit-out-liverpool",
    title: "Inside a Cat B fit-out in Liverpool: the Sentric Music project",
    seoTitle: "Cat B office fit-out in Liverpool: Sentric Music",
    summary: "A circa £110K Cat B fit-out in Liverpool: chain-and-globe lighting, acoustic booths, a boardroom with an operable wall and a lounge around a record wall.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Case study",
    readTime: "3 min",
    image: "images/sentric-10-booths.jpg",
    featured: false,
    body: `Sentric Music is a music rights business, and this is their Cat B office fit-out in Liverpool. It came in at circa £110,000, and it is a good example of how much character a fit-out can have when the ideas behind it are clear.

Here is what went in, and why I think it works.

## What we built

The Cat B fit-out included:

- A lounge built around a record wall
- Bespoke chain-and-globe feature lighting
- High-back acoustic booths
- A boardroom with an operable wall
- Meeting rooms
- A staff kitchen

Nothing on that list is exotic. What makes it work is how the pieces fit together, and where the attention went.

## The lounge and the lighting

For a music business, a record wall is about as direct a statement of what they do as you can get. Building the lounge around it puts the brand in a room people actually spend time in, rather than leaving it to a logo in reception.

The chain-and-globe lighting does the same job overhead. It is a bespoke piece, and bespoke feature lighting is more of a coordination job than people expect. It has to be fixed to carry its weight, wired and controlled, and it has to live alongside everything else on the ceiling: detectors, grilles and access to the void. On any job, those things need working out before a feature like that goes up, not after.

[image:sentric-06-meeting.jpg]
[caption:Sentric Music, Liverpool: high-back booths, with records displayed on the wall behind]

## Places to work, not just desks

A good Cat B gives people a choice of where to work. The high-back acoustic booths give somewhere to concentrate or take a call without booking a room. The meeting rooms take the conversations that need a door. The boardroom takes the bigger ones.

The operable wall is what lets the boardroom earn its space. An operable wall lets a room change size: closed, it is a boardroom, and opened, it joins the space next to it. Any operable wall needs planning. The track hangs from the structure above the ceiling, the panels need somewhere to stack, and the sound has to be stopped in the void above the track as well as at the panels.

There is more on booths, pods and meeting room acoustics in [acoustics in the modern office](https://www.tatton-projects.co.uk/blog/office-acoustics-booths-and-pods).

## The kitchen in the middle of things

In any office, the staff kitchen is the room almost everyone uses every day. A tea point in a corner is fine for making a drink. A proper kitchen with somewhere to sit tends to become where people meet. On a fit-out it is also one of the more involved rooms to build, with water, drainage, power for appliances and extract all coming together in one place.

[image:sentric-02-lounge-wide.jpg]
[caption:Sentric Music: the staff kitchen]

## What I take from it

The lesson I'd draw from Sentric is that a Cat B works best when it has a clear idea behind it, and when the effort goes into the places people see and use every day. Feature lighting, a strong lounge and good places to work do more for a floor than spreading the same money thinly across everything.

> A fit-out doesn't need everything to be special. It needs a few things to be very good, and the rest to be right.

There are more photos on the [Sentric Music project page](https://www.tatton-projects.co.uk/work/sentric-music). Our published 2026 ranges are on the [cost guide](https://www.tatton-projects.co.uk/costs): £70 to £110 per sq ft for a standard Cat B, and £110 to £180 and upwards for high specification, excluding VAT and loose furniture.

If you have a floor and an idea of what you want it to say about your business, send us the floor plan and a few lines on how your team works. You'll get a straight answer on what it would cost, from the person who would run the job.`
  },

  {
    slug: "whats-not-in-a-fit-out-price",
    title: "Furniture, AV and IT: what's not in your fit-out price",
    seoTitle: "What's not included in an office fit-out price",
    summary: "Our fit-out rates exclude VAT and loose furniture. Here is what else to budget for separately: IT, AV, connectivity, moving, signage, fees and contingency.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Cost",
    readTime: "3 min",
    image: "images/sentric-05-boardroom.jpg",
    featured: false,
    body: `Our published office fit-out rates exclude two things outright: VAT and loose furniture. That is stated on our [cost guide](https://www.tatton-projects.co.uk/costs). Furniture is usually bought separately, and whether VAT is a real cost depends on your business.

But a business moving office spends money on far more than the fit-out contract and a set of chairs. The budget surprises on an office move often aren't overruns on the building work at all. They are items that were never in anyone's budget.

Here is what to list separately, so it is in your numbers from the start.

## Furniture, and the grey area around it

Loose furniture means desks, chairs, meeting tables, soft seating and storage. It is normally bought separately, often direct from a furniture supplier.

Fixed joinery, such as the tea point, built-in storage and the reception desk, is normally part of the fit-out. Joinery and tea points come to about 10 per cent of a typical Cat B on our published split.

The grey area is everything in between: booths, pods, lockers, built-in banquettes. Decide early who is supplying them, because they affect power, data, fire detection and the layout, and they are easily left out of both budgets.

## IT and connectivity

The fit-out normally provides containment for cabling, and often the data cabling to desks and rooms. What it usually doesn't provide is the equipment: switches, servers, wireless access points, computers, phones and printers. Check where the line falls on your job, because cabling is a common overlap between the fit-out and the IT budget.

Connectivity is separate again. A new internet connection into the building is arranged with the provider, and it can take longer to set up than people expect. Order it early, so you don't end up with a finished office and no connection.

## AV and meeting rooms

Screens, video conferencing kit, speakers, microphones and room booking panels are normally an AV supplier's package. The fit-out provides what sits behind them: power and data at the screen position, containment in the wall, and solid backing inside the partition so the screen has something to fix to.

That backing has to go in before the partition is boarded, which is why AV needs deciding during the design, not after handover.

> The cheapest time to plan for a screen is before the wall is built. After that, every change means opening it up.

## Moving, signage and the rest

**Moving.** Removals, crates, IT disconnection and reconnection, and the staff time it takes.

**The old office.** Rent and running costs while you are paying for two buildings, and any [dilapidations](https://www.tatton-projects.co.uk/blog/dilapidations-and-fit-out) claim on the premises you are leaving.

**Signage and branding.** Fire safety signs and safety markings on glazing are normally in the fit-out. Branded graphics, logos and external signs often aren't, and an external sign may need consent from the council.

**Fees.** If you appoint a designer, project manager, cost consultant or M&E consultant directly, their fees sit outside the contractor's price. So do the landlord's costs of approving the works if your lease passes them on, and your own legal fees.

**Security and access control.** Sometimes in the fit-out, sometimes a separate specialist package, sometimes tied to the landlord's system. Ask.

**Appliances, plants and artwork.** Small individually, easy to forget collectively.

**VAT.** Fit-out work is normally charged at the standard rate. Whether you can recover it depends on your business's VAT position, so check with your accountant rather than assuming either way.

**Contingency.** Hold one, separate from the fit-out price, for the things you decide you want once you see the space taking shape.

## Getting it all on one page

When we price a fit-out, the quote says plainly what is in it and what isn't, so you can build the rest of your budget around it. Send us the floor plan and your brief, and we'll do a free feasibility appraisal on the floor. The rates themselves are explained in [what an office fit-out costs per square foot](https://www.tatton-projects.co.uk/blog/office-fit-out-cost-per-square-foot-manchester).`
  },

  {
    slug: "refurbishing-an-office-to-let",
    title: "Refurbishing a vacant office floor to let it faster",
    seoTitle: "Refurbishing a vacant office floor to let",
    summary: "What a Cat A refresh costs, what agents and tenants notice on a viewing, and where a landlord's refurbishment money does most to get an empty floor let.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Landlords",
    readTime: "3 min",
    image: "images/stockport-06-openplan.jpg",
    featured: false,
    body: `An empty office floor still costs its owner money. Service charge, insurance and security carry on, and depending on the property and any reliefs that apply, business rates can too. The longer the void, the bigger that bill gets.

The usual answer is a refurbishment before the floor is marketed. The skill is spending on the things that actually get a floor let, rather than on things the next tenant will rip out.

## What a Cat A refresh buys

Our published 2026 range for a Cat A refresh is **£45 to £70 per sq ft**, excluding VAT. That typically covers ceilings, lighting, raised floor, basic mechanical and electrical work and decoration, leaving a clean, open floor ready for a tenant's own fit-out. The full ranges are on our [cost guide](https://www.tatton-projects.co.uk/costs), and there is more on the difference between Cat A and Cat B on our [Cat A and Cat B fit-out](https://www.tatton-projects.co.uk/cat-a-cat-b-fit-out) page.

Where a building lands in that range depends on what is already there. A floor with sound ceilings and air conditioning in good order needs a lighter touch than one where the plant is at the end of its life.

## What viewers notice

Your letting agent knows your local market, and their view on what is letting should shape the brief. That said, a few things matter on almost every floor.

**The way in.** The entrance, reception, lift lobby and stairs. A tenant's staff and visitors will walk through them every day, and they are the first thing a viewer sees.

**The toilets.** Tired toilets put viewers off quickly. Showers, changing space and somewhere to leave a bike are often on tenants' lists too.

**Light and air.** A bright floor with good daylight and modern LED lighting, and air conditioning that is clearly working and quiet.

**A floor that's easy to plan.** A clear, regular open space with working floor boxes and a clean ceiling grid lets a tenant picture their own layout.

**The energy rating.** Tenants and their advisers will ask about the EPC, and the minimum standards rules make it more than a nice-to-have for the landlord. More on that in [what MEES means for letting](https://www.tatton-projects.co.uk/blog/mees-epc-changes-what-landlords-need-to-do).

> Viewers form a view of a building before they reach the floor. The entrance, the lift and the toilets do a lot of the selling.

## Where to put the money

**Common parts first.** If you control the common parts, money spent there helps every floor in the building, not just one.

**Do the energy work in the same void.** Lighting, controls and fabric improvements are far easier to carry out on an empty floor alongside the refresh than around a tenant in occupation.

**Don't over-design.** Unless you are deliberately offering a fitted floor, avoid partitions, feature finishes or anything else a tenant may want to strip out. Neutral and well made is the brief.

**Think carefully about fitted space.** Some landlords now go beyond Cat A and put in meeting rooms, a kitchen and sometimes furniture, so a tenant can move straight in. It can suit smaller suites, and it carries more risk. There is more in [Cat A+ and plug-and-play offices](https://www.tatton-projects.co.uk/blog/cat-a-plus-fit-out-explained).

## Timing it

The best time to plan a refurbishment is before the current tenant leaves. Survey the floor while you still have access, agree the scope and order anything with a long lead time, so the work can start as soon as the floor is empty.

Talk to your agent about when the marketing photographs are taken, too. A floor shown finished does better than one shown half done.

## Send us the floor

If you have a floor coming vacant, send us the floor plan, the EPC and some photos of the floor and the common parts as they are now. We'll do a free feasibility appraisal and tell you what a refresh would cost, what we would prioritise for the money, and what we would leave alone.`
  },

  {
    slug: "healthcare-fit-out-occupied-buildings",
    title: "Care home and healthcare refurbishment: how it works while residents and patients stay",
    seoTitle: "Healthcare Fit Out with Residents In",
    summary: "How care homes, nursing homes and surgeries are refurbished without stopping care: phasing by wing, infection control, out-of-hours windows, fire strategy and cost.",
    metaDescription: "Healthcare fit out in occupied buildings: care homes, nursing homes and surgeries refurbished wing by wing, with infection control and fire safety live.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Healthcare",
    readTime: "7 min",
    image: "",
    featured: false,
    body: `A [care home refurbishment](/healthcare-fit-out) with residents in is run wing by wing or room by room, behind sealed screens, with noisy work kept to agreed windows and each phase handed back ready to use. The home decides who moves and when. Infection control and the fire strategy stay live throughout, and the programme follows the home's routine.

Patients don't stop arriving because the builders are in. A GP surgery, a dental practice or a clinic still has a full appointment book, and a care home still has residents living in the rooms either side of the work. The job has to fit around them.

Most of what I'd say about [building around a business that cannot close](https://www.tatton-projects.co.uk/blog/building-around-a-business-that-cannot-close) applies here too. This post is about what changes when the people on the other side of the screen are patients or residents rather than customers or staff.

## Dust is an infection risk, not just a mess

In an office, dust is a nuisance and a cleaning bill. In a healthcare building it can carry fungal spores and bacteria, and the people most at risk are the ones least able to fight them off. So the separation has to be built to a higher standard than almost anywhere else.

- Full-height screens sealed at the floor, the ceiling and every joint, rather than hoarding panels butted together
- Ventilation grilles in the work zone sealed, or the system serving it isolated, so dust isn't pulled into ductwork and delivered to a consulting room down the corridor
- A clean-down point and tacky mats at the exit from the works
- Waste bagged and covered before it leaves the zone, and taken out by a route patients don't use
- The boundary of the works damp-wiped at the end of every shift

Water needs the same thinking. When pipework is altered, redundant runs should be cut back rather than capped and left, because a dead leg of standing water is where legionella grows. The building's water risk assessment may need updating once the work is finished.

Most practices and care operators have someone responsible for infection prevention and control. They should see the method before work starts and be able to walk the screen line whenever they want.

> The screen between the works and the waiting room is part of the building's infection control for as long as it stands. Treat it like a wall, not a curtain.

## Phasing around the appointment book

On an office floor we phase by zone. In a surgery the zones are set by the clinics. The first conversation with a practice manager is about which rooms can come out of use, when, and where those clinics go in the meantime. Sometimes a meeting room becomes a temporary consulting room. Sometimes a service moves elsewhere for a while. That is the practice's call, but it has to be made with the programme in front of them.

A care home is different again. Moving a resident out of their room is a big event for them and their family, and the home decides who moves, if anyone. We plan around that decision rather than the other way round.

Each phase has to come back ready for clinical use, not nearly finished. Clinical rooms usually have their own finishes: sheet flooring coved up the wall so there's no joint for dirt to sit in, wipeable wall finishes, sealed ceilings and the right hand-wash basins and taps. What a room needs depends on what it's used for, and that should be set out in the client's brief.

There is published guidance for healthcare buildings, the Health Building Notes and Health Technical Memoranda, covering things like ventilation, water and fire. Which parts apply depends on the type of building and who commissions the work, so confirm that with the client's estates or compliance lead rather than assume.

## Noise windows

Quiet means something specific in a healthcare building. A GP listening to a chest, a hearing test, a difficult conversation in a consulting room: none of those can happen next to a core drill, even if the noise level would be acceptable in an office.

So noisy work is agreed in windows: before the first appointment, over lunch, after the last clinic or at weekends. Structure carries vibration further than people expect, so the window has to cover the rooms above and below as well as next door. The practice manager should have one number to ring to stop noisy work immediately, and the person who answers should be the one running the job.

## Fire strategy when people can't just walk out

In a care home, and in many clinical buildings, the fire strategy assumes some people will need help to move. Rather than everyone leaving at once, residents or patients may be moved through fire doors into the next protected part of the building. This is often called progressive horizontal evacuation, and it only works if the compartments and fire doors are intact at every stage of the works.

That means:

- Any hole made in a fire-resisting wall or floor is sealed the same day, temporarily if necessary
- Fire doors stay shut and working, never wedged open for a delivery
- Detector isolations are done under a permit and reinstated before the end of the shift
- Hot works are permitted, supervised and checked afterwards
- The manager knows every day what has been isolated and where the works boundary is

The operator remains responsible for fire safety in their building throughout. Our job is to make sure the works never undermine it. There's more on the general principles in [fire safety in a fit-out](https://www.tatton-projects.co.uk/blog/fire-safety-in-office-fit-outs).

## What is different about refurbishing a care or nursing home?

A surgery empties at the end of the day. A care home doesn't. The building is somebody's home at every hour, so the bedrooms, day rooms, dining rooms and wet rooms are refurbished in a sequence the home has agreed, and each room or wing comes back finished before the next one starts.

The programme is built around the home's routine rather than the contractor's. Medication rounds, the use of the day rooms and visiting all shape when a corridor can be closed or a noisy task can happen. That means talking to the manager every day, not only at the start.

Out-of-hours work means something different here too. Residents are at home in the evenings, at night and at weekends, which is when an office job would do its noisiest work. In a care home the quiet windows are agreed with the manager and may fall in the middle of the day, when residents are elsewhere in the building.

Services need particular care. Nurse call, data and power to a resident's room are part of how they are looked after. A room shouldn't go back into use until everything in it has been tested and the home has accepted it, including the call point by the bed and in the en suite.

## What does working around residents add to the cost?

Working around a live operation typically adds 10 to 25 per cent to a fit-out or refurbishment. That covers out-of-hours labour, phased handbacks, dust and route separation and additional security. In a care home it also covers the extra cleaning, screening and supervision described above.

It has to be in the budget from the first appraisal, not added later as a variation. A price that leaves it out isn't cheaper. It just hasn't counted the cost of keeping the home running.

## Care home refurbishment: common questions

**Do residents have to move out?** Not usually. A refurbishment can be phased so residents stay, and the home decides whether anyone moves room for a phase. We plan the sequence around that decision.

**What's the difference between a care home fit-out and a refurbishment?** A fit-out usually means fitting out a new or converted building before residents arrive. A refurbishment is work to a home that is already open, which is where phasing, infection control and the fire strategy take over the programme. Our [care home fit out](/healthcare-fit-out) page covers both.

**How is infection risk kept down?** Sealed work zones, negative pressure and HEPA extraction where needed, dedicated routes and cleaning regimes agreed with the home before work starts. The home's infection prevention and control lead should see the method and be able to walk the screen line at any time.

**Do you work on care homes outside the North West?** Yes. Healthcare fit-out and refurbishment is delivered on selected projects across the UK, managed from Manchester.

## Before you ask for prices

Send us the floor plans, a list of the rooms and how each is used, the clinic times or routines that can't move, and some photos. We'll tell you how we would phase it and what it is likely to cost, including the separation and out-of-hours work, and the person who prices it will be the person running it on site. More on how we approach this work is on our [healthcare fit-out](https://www.tatton-projects.co.uk/healthcare-fit-out) page.`
  },

  {
    slug: "hotel-refurbishment-while-trading",
    title: "Refurbishing a hotel while it keeps selling rooms",
    seoTitle: "Refurbishing a hotel while it stays open",
    summary: "How a hotel refurbishment works while the hotel trades: taking rooms out in blocks, controlling noise, separate routes for builders, and back of house.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Hospitality",
    readTime: "4 min",
    image: "",
    featured: false,
    body: `Every room a hotel takes off sale for a refurbishment is a night's revenue it never gets back. That is where every conversation with a hotel operator starts, and it should shape how the job is planned, priced and run.

We've worked in hotels that kept selling rooms throughout, and the general principles of [working around a business that cannot close](https://www.tatton-projects.co.uk/blog/building-around-a-business-that-cannot-close) all apply. A hotel has a few problems of its own, though, and they're worth understanding before you ask anyone for a price.

## Taking rooms out in blocks

Rooms come out in blocks, not one at a time scattered around the building. A block can be worked, protected, inspected and handed back as one, which is quicker and quieter than chasing single rooms from floor to floor.

How the blocks are drawn depends on the scope. If the job is decoration, carpets and furniture, a corridor or a floor at a time usually works. If the bathrooms are being redone, the building decides for you. In many hotels the en-suites are stacked one above another and share the same drainage and water risers, so isolating a riser can take every room on that stack out of use, on every floor.

Then there are the rooms next to the work. A room above a bathroom being stripped out may be technically available, but nobody will enjoy staying in it. Whether those rooms come off sale or are sold with a warning is the hotel's decision. It needs making with the programme in front of the revenue team, not on the morning.

The handback date for each block has to be one you can trust, because those rooms will be sold the moment they're back. I'd always build and sign off a sample room first. It finds the problems once, rather than in every room in the hotel.

## Noise runs the other way round

In an office or a shop, noisy work goes out of hours. In a hotel, out of hours is when the building is full and people are asleep. The workable window is the middle of the day, between checkout and check-in, when most guests are out.

Even then, not every guest is out. Shift workers, people with jet lag, families with small children, last night's wedding party. Breaking out tiles and core drilling carry through a concrete frame much further than you would think. So the front desk needs to know each morning which work is noisy and where, so they can put guests well away from it.

> In a hotel the night is the one time you can't make noise. Everything noisy has to fit between checkout and check-in.

## Guests and builders don't share a corridor

A guest's stay shouldn't include watching builders go past, if it can be helped. That means a separate route in and out for the works: a back-of-house entrance, a service lift or a protected stair, and nothing carried through reception. Where a corridor has to be shared, it's split with a clean, decorated hoarding and the carpet is protected.

Operatives need briefing on how to behave in a building full of guests, with their welfare facilities back of house. Access to guest floors and rooms is controlled by the hotel, not by us.

Hotels are sleeping accommodation, so fire safety during the works matters more than almost anywhere. Escape routes stay clear and protected, bedroom and corridor fire doors stay closed and working, and any detector isolations are done under permit and reinstated before the end of the shift.

## Back of house is where the hotel actually runs

Kitchens, laundries, plant rooms and staff areas are the parts guests never see. They're often in the worst condition, and the hotel can't trade without them.

A kitchen refurbishment needs a plan for how food gets served while it is out of action, whether that's a temporary kitchen, a reduced menu or a banqueting kitchen elsewhere in the building. That is the operator's call, but the programme has to be built around it. There's more on the kitchen side in [what drives the cost of a bar and restaurant fit-out](https://www.tatton-projects.co.uk/blog/bar-and-restaurant-fit-out).

Plant shutdowns are the other big one. Turning off hot water or heating to connect new pipework affects every occupied room on that system, so shutdowns are planned for the quietest periods in the hotel's calendar and kept as short as possible.

Furniture, fixtures and equipment are often bought by the hotel directly. Deliveries have to match the room blocks, because there's rarely anywhere to store a floor's worth of headboards, and someone has to take the packaging away.

## What to send us

Send us the room schedule, plans if you have them, what you want done to each type of room, and the trading calendar: the busy weekends and events you can't afford to lose. We'll tell you how we would split the hotel into blocks, how the noisy work would be handled and what it's likely to cost, with the phased working priced in from the start. More on our approach is on our [hospitality fit-out](https://www.tatton-projects.co.uk/hospitality-fit-out) page.`
  },

  {
    slug: "bar-and-restaurant-fit-out",
    title: "Restaurant and bar fit-out cost: what drives the price and the programme",
    seoTitle: "Restaurant Fit Out: Cost, Extraction and Programme",
    summary: "Restaurant, bar and hospitality fit out cost comes down to extraction, power, gas, drainage, the back bar and finishes: what drives it, and what to check.",
    metaDescription: "Restaurant and bar fit out: extraction, power, gas, drainage and the back bar drive cost and programme, and what to check before signing a lease.",
    date: "2026-10-17",
    updated: "2026-12-22",
    author: "Dave Groom",
    category: "Hospitality",
    readTime: "4 min",
    image: "images/leeds-bar-01-restaurant.jpg",
    featured: false,
    faqTitle: "Questions about restaurant and bar fit out cost",
    faqs: [
      ["What does a restaurant fit out cost?", "There is no honest single rate, because the cost is driven by things that vary from unit to unit: where the kitchen extraction can go, whether the power, gas and drainage need upgrading, the back-bar equipment and finishes that survive service. We price from the unit's details, the concept and an equipment list."],
      ["What does a hospitality fit out cost?", "For a restaurant, bar, cafe or hotel food and beverage space, the cost is set by the same few things: the kitchen extraction and where it can run, upgrades to power, gas and drainage, the back-bar and kitchen equipment, and finishes that survive service. If the venue keeps trading during the works, out-of-hours working and phasing add to it, typically 10 to 25 per cent on our published rates for occupied buildings."],
      ["What does a bar fit out cost?", "It depends mainly on the back bar and services. The back bar holds fridges, glass washers, ice machines, tills and the coffee machine, each needing power, water or drainage and ventilation, and draught beer needs a cooled cellar and a line route to the bar. Those, not the joinery finish, move the price most."],
      ["What does a restaurant fit out involve?", "Front of house and back of house together: kitchen extraction and make-up air, power, gas, water and drainage, a back bar built around its equipment, then floors, acoustics and seating that survive service and meet fire performance standards. The extraction route and services capacity decide whether a unit works at all."],
      ["What is the biggest risk in a restaurant fit out?", "Extraction. A commercial kitchen needs a canopy, ductwork, a fan and often odour control, and the landlord has to agree the route. External ductwork often needs planning permission, so find out where the extract can go before you sign the lease."],
      ["Who should do the gas work in a restaurant fit out?", "A Gas Safe registered engineer. Where gas cooking sits under the canopy, the gas supply should be interlocked with the extraction so it shuts off if the fan stops."]
    ],
    body: `A restaurant, bar or other hospitality fit out's cost is driven mostly by what customers never see: kitchen extraction, power, gas, water and drainage, and a back bar that is really a set of machines. Finishes come after. We don't publish one rate for a restaurant or bar, because those items vary so much between units; we price from the unit, the concept and the equipment list.

Most bar and restaurant budgets start with what the customer will see: the bar, the booths, the lighting, the tiles. Those matter, but the money and most of the programme risk sit in things the customer never notices, behind the kitchen wall and above the ceiling.

Before founding Tatton Projects in 2020, I delivered a [bar and restaurant fit-out in Leeds](https://www.tatton-projects.co.uk/work/leeds-bar) as project and contracts manager. The lessons from that kind of job are the ones I bring to every hospitality price we put together now.

## Extraction decides whether the site works at all

A commercial kitchen needs a canopy over the cooking, ductwork to take the air out of the building, a fan, and often odour control and silencing. The question on most sites is where the duct goes. Up through the building to roof level, out through a side wall, across someone else's ceiling void: each one has different costs and different people to persuade.

The landlord will need to agree it. External ductwork and fans often need planning permission, and the council will usually want to know how odour and noise are being dealt with. In a listed building or a conservation area that gets harder still.

Two things are easy to forget. Air taken out has to be replaced, or the kitchen runs hot, doors slam and gas appliances don't burn properly. And where gas cooking sits under the canopy, the gas supply should be interlocked with the extraction so it shuts off if the fan stops. The ductwork also needs access panels for cleaning, because grease builds up inside it and is a fire risk.

> If the unit has never had a kitchen, find out where the extract can go before you sign the lease. It is the one item that can stop the whole project.

## Power, gas, water and drainage

A busy kitchen and bar draws a lot of power. Ovens, fryers, dishwashers, glass washers, fridges, ice machines, the coffee machine, cellar cooling and air conditioning all add up, and the existing supply may not be enough. An upgrade goes through the network operator on their timescale, not yours, so apply early. The same goes for a larger gas meter, and all gas work has to be done by a Gas Safe registered engineer.

Drainage gets less thought than it deserves. Kitchens and bars put grease down the drain, so the design needs a way of keeping it out of the sewer, usually a grease trap or similar. Glass washers and ice machines behind the bar need drainage too, with proper falls, in a space that is often tight.

If you're serving draught beer, the cellar needs cooling and the beer lines need a route from the cellar to the bar. The longer and more awkward that route, the harder the beer is to keep right.

## The back bar is equipment, not just joinery

From the front, the back bar looks like a piece of furniture. In practice it's a machine. It holds fridges, glass washers, ice machines, tills and the coffee machine, and every one needs power, water or drainage and somewhere for its heat to go. Fridges boxed into joinery with no ventilation run hot and fail early.

It also has to work for the people behind it. Where the glass washer sits, how many stations there are and how far staff walk on a busy night are decisions for the operator, made at the drawing stage, because the joinery is built off site and changes later are expensive.

[image:leeds-bar-04-booths.jpg]
[caption:Booth seating at the Leeds bar and restaurant, delivered by Dave Groom as project and contracts manager before founding Tatton Projects in 2020]

## Finishes that survive service

Kitchen floors need slip resistance, coved edges so they can be cleaned properly, and falls to the gullies. Front-of-house floors take spilt drinks, chairs dragged across them and heavy cleaning every night.

Hard surfaces look good in photographs and make a full room loud. Acoustic treatment in the ceiling, upholstered booths and soft finishes in the right places make the difference between a room people stay in and one they leave. Upholstery for commercial seating also has to meet fire performance standards, so check the fabric before you settle on a sample.

## What sets the opening date

The opening date is usually fixed before the fit-out starts, because staff are hired and bookings taken against it. What decides whether you hit it:

- Long-lead items: the extract system, kitchen equipment, bespoke joinery and upholstery
- Utility upgrades, which you don't control
- Consents: the landlord, building control, and planning for the extract and any illuminated signage
- Licensing: if the premises is licensed and the layout changes, the licence plan may need updating, so take advice from a licensing specialist early
- Registering the food business with the council before trading
- Commissioning, a deep clean and time for staff to learn the kit before the first customer

Send us the unit's details, the concept, an equipment list if you have one and some photos. We'll tell you whether the extraction and services are workable and what the fit-out is likely to involve, ideally before you commit to the lease. If the restaurant sits inside a hotel that's still trading, [refurbishing a hotel while it keeps selling rooms](https://www.tatton-projects.co.uk/blog/hotel-refurbishment-while-trading) covers the phasing side. More is on our [hospitality fit-out](https://www.tatton-projects.co.uk/hospitality-fit-out) page.`
  },

  {
    slug: "shopfitting-from-strip-out-to-trading",
    title: "Shopfitting: from strip-out to trading",
    seoTitle: "Shop Fit Out Stages: Strip-Out to Opening",
    summary: "The stages of a shopfit from survey and approvals through strip-out, services, shopfront and fixtures to handover, and the things that push opening day.",
    metaDescription: "A shop fit out stage by stage: survey and approvals, strip-out, services, shopfront and fixtures to handover, and the things that push opening day.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Retail",
    readTime: "4 min",
    image: "images/calvin-klein-02-complete.jpg",
    featured: false,
    body: `A shop has one date that matters: the day it opens. Everything in a shopfit is planned backwards from it, and the stages have to land in the right order, because there is rarely any slack left at the end.

Before I set up Tatton Projects, I delivered a [Calvin Klein store](https://www.tatton-projects.co.uk/work/calvin-klein) fitted out from a bare shell inside a live shopping centre, and a [Fossil shopfit in London](https://www.tatton-projects.co.uk/work/fossil), both as project and contracts manager. The stages below are the ones I'd run on any store today.

## Survey, approvals and strip-out

Brand drawings are usually drawn for an ideal store, not your unit. A measured survey finds the columns, the changes in floor level, the real ceiling height and where the incoming services actually are, and it's the first thing to do.

Then the approvals. The landlord will want to approve the fit-out drawings, and building control will usually be involved in the internal works. On a high street, a new shopfront can need planning permission and signs can need advertisement consent, particularly illuminated ones, so check with the council before the shopfront is ordered. In a shopping centre the landlord's own rules come first, and I've covered those separately in [fitting out a shopping centre unit](https://www.tatton-projects.co.uk/blog/fitting-out-a-shopping-centre-unit).

If the building was built or refitted before 2000, it may contain asbestos, and that needs identifying before strip-out disturbs it. In practice that means a refurbishment and demolition survey of the areas being stripped.

Strip-out takes the previous tenant's fit-out back to whatever the lease says the unit should be. It's also where the programme risk shows itself: an uneven slab, damaged screed, old services in strange places. Far better to find them now than when the floor finish is already on its way.

## First fix: the frame and the services

New walls go up for the stockroom, fitting rooms and back of house, and framing goes in for anything fixed to the walls. Wall bays and display fixtures need something solid to hang from, so the fixing positions are set out and the timber or steel supports go in now, before the walls are boarded. Finding a fixing point later means cutting open a finished wall.

> Fixing positions are decided before the walls are boarded, not after. Every wall bay you forget is a wall you open up again.

The services go in at the same stage: lighting circuits, power for tills and displays, data, heating and cooling, fire alarm, sprinklers where the building has them, and security such as CCTV and the tag detection at the door. All of it is routed and tested before the ceiling closes.

[image:calvin-klein-07-frame.jpg]
[caption:The Calvin Klein store at framing stage, a job Dave delivered as project and contracts manager before Tatton Projects was formed]

The shopfront is usually one of the longest-lead items, so it's ordered as soon as it's approved and installed while work carries on inside. Until it's in, the unit is only as secure as its hoarding.

## Finishes and fixtures

Floors are levelled and finished before the fixtures arrive, because mid-floor units and cash desks sit on them and need to be level. Ceilings, bulkheads and decoration follow, and the lighting goes in ready to be aimed once the fixtures are in place.

Shop fixtures are mostly made off site, by a specialist joinery workshop or supplied by the brand. They arrive on a fixed delivery slot and need a finished, protected floor and clean walls to go onto. If the fixtures turn up and the store isn't ready, they sit in the stockroom and the programme slips.

Second fix brings the services to life: lights on and focused, tills powered, alarms connected. Then the testing and paperwork: the electrical certificate, fire alarm and emergency lighting certification, and the building control completion certificate.

## Handover, and the days before opening

A store handed over on the morning of opening hasn't really been handed over. The brand's merchandising team and the stock delivery need the shop complete, snagged and cleaned before they start, so handover has to leave them room to do their work.

The things that most often push a store programme are much the same on every job: approvals that come late, shopfront lead times, a slab problem found at strip-out, and design changes from the brand once work has started. The first three can be planned for. The last one needs a firm sign-off on the drawings before anything is ordered.

If you have a unit lined up, send us the address, the landlord's pack or lease plan and the brand drawings. You'll get a price and an honest view of the programme from the person who would run the job. There's more on what we do on our [shopfitting](https://www.tatton-projects.co.uk/shopfitting-manchester) page.`
  },

  {
    slug: "fitting-out-a-shopping-centre-unit",
    title: "Fitting out a unit in a shopping centre: landlord rules and night work",
    seoTitle: "Shopping Centre Unit Fit Out: The Rules",
    summary: "Fitting out a shopping centre unit: the fit-out guide, nominated contractors, hoardings, permits, booked deliveries and working while the mall is shut.",
    metaDescription: "Fitting out a shopping centre unit: the landlord's fit-out guide, nominated contractors, hoardings, permits, booked deliveries and night work.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Retail",
    readTime: "4 min",
    image: "images/calvin-klein-04-hoarding.jpg",
    featured: false,
    body: `Inside a shopping centre you're building in somebody else's property, and it never really stops. Shoppers are there all day, cleaners and security are there all night, and centre management has rules for everything in between.

The [Calvin Klein store](https://www.tatton-projects.co.uk/work/calvin-klein) I delivered as project and contracts manager, before Tatton Projects was formed, was fitted out from a bare shell inside a live centre. This post is about the centre's side of that kind of job: the rules, the permits and the night shifts. The stages of the fit-out itself are in [shopfitting from strip-out to trading](https://www.tatton-projects.co.uk/blog/shopfitting-from-strip-out-to-trading).

## The fit-out guide comes before the drawings

Most centres have a tenant fit-out guide, sometimes called a tenant handbook or design criteria. It's the most important document on the job, and it should be read before the store is designed, not after.

It will usually set out:

- The condition the unit is handed over in, which services are provided and where they're capped
- The shopfront zone, the signage zone and any rules on heights and materials
- What drawings and method statements need approving, and how the approval process works
- Which work has to be carried out by the centre's own nominated contractors
- Working hours, delivery rules and the permit system

The point about nominated contractors matters for cost and programme. Many centres insist that work on their sprinklers, fire alarm, building management system or roof is done by their own contractors. You don't control their price or their diary, so they need to be in the programme from the start.

Some centres also charge for reviewing drawings or for services such as waste removal. Find out before you price, not after.

## Hoardings, permits and the centre's fire systems

The hoarding goes up before anything else, built to the centre's specification and often finished with the brand's graphics. It sits between a trading mall and a building site, so it has to stay clean, secure and tidy every day, and the centre will notice when it isn't.

Behind it, everything runs on permits. Hot works, isolating a fire alarm zone, draining down a sprinkler system, working at height on the shopfront, going onto the roof: each needs a permit from centre management, with a start and an end, closed out when the work is done. Operatives are usually inducted by the centre before starting, and method statements are usually submitted in advance.

If the centre is sprinklered, a new ceiling usually means heads being moved or added, done by the approved sprinkler contractor under permit and restored before the end of the shift. The unit's fire alarm ties into the centre's system. Dust in the wrong place can set off detectors, and a false alarm in a busy centre won't make you popular with management.

> A shopping centre unit is two jobs at once: a building site behind the hoarding and a polite neighbour in front of it.

## Deliveries and waste go round the back

Nothing comes through the mall while it's trading. Materials arrive through the service yard in booked delivery slots and travel along service corridors and up goods lifts, often with limits on vehicle size and on how long you can stay in the bay. Large items like shopfront glass may only be able to come through the mall after it closes.

There's rarely anywhere to store anything, so the unit itself becomes the store, and deliveries have to arrive when they're needed rather than when it suits the supplier. Waste goes out the same way it came in, and the centre will have its own arrangements for it.

## Night work, and what it costs

The noisy and dusty work, breaking out floors, drilling into the slab, cutting, is usually done when the centre is closed. Quieter work may be allowed behind the hoarding during trading hours, but that's the centre's decision.

Night shifts need the centre's security on site, proper lighting, and supervision just as much as day shifts do. Out-of-hours labour costs more, and people are less productive at three in the morning than at ten, so the programme should be honest about that. A contractor who prices a centre unit as if it were a high street shop with normal hours has either not read the fit-out guide or is planning a variation.

## Before you sign for the unit

If you've got a unit in a centre lined up, send us the fit-out guide, the lease plan and the brand drawings. We'll read the landlord's rules and tell you what they mean for the cost and the programme before you commit. We work UK-wide on [commercial fit-out](https://www.tatton-projects.co.uk/commercial-fit-out-uk), and there's more on retail work on our [shopfitting](https://www.tatton-projects.co.uk/shopfitting-manchester) page.`
  },

  {
    slug: "building-a-self-storage-facility",
    title: "Building a self-storage facility: from bare site to trading",
    seoTitle: "Self Storage Construction: Slab, Frame and Cladding",
    summary: "Building a self storage facility step by step: planning, slab, portal frame, cladding and roller shutters, with our circa £115,000 Pendrick build.",
    metaDescription: "How self storage construction works: planning, the slab, a steel portal frame, insulated cladding and roller shutters, shown on our Pendrick Self Storage build.",
    date: "2026-10-17",
    updated: "2026-12-10",
    author: "Dave Groom",
    faqTitle: "Questions about self storage construction",
    faqs: [
      ["What does self storage construction involve?", "Planning permission, a site investigation and an engineer's design, then groundworks and a flat concrete slab, a steel portal frame, insulated wall and roof cladding, roller-shutter bays and personnel doors, services, and the external works. Building regulations approval and a completion certificate close it out."],
      ["How much does it cost to build a self storage facility?", "Our [Pendrick Self Storage](/work/pendrick-self-storage) build went from bare site to trading unit for circa £115,000. Every site is different, because the ground, the drainage, the size and the shutter count set the price, so you get a written cost plan for your site rather than a rate."],
      ["Does a self storage building need planning permission?", "A new building does. Storage generally falls within use class B8, storage or distribution, but check the position for your site with the council or a planning consultant, including any conditions on hours, access and parking."],
      ["Why are self storage buildings steel portal frames?", "A portal frame gives a clear span with no internal columns, so the space inside can be divided however the operator wants. It is fabricated off site and bolted together on site. More is on our [self storage construction](/industrial-units-warehouses) page."],
      ["Can an existing building be converted to self storage?", "Often, yes, and it can avoid building new. Our [building conversions](/building-conversions) page covers that route."]
    ],
    category: "Industrial",
    readTime: "4 min",
    image: "images/pendrick-04-complete.jpg",
    featured: false,
    body: `Self storage construction means building a flat concrete slab with the column bolts cast in, putting up a clear-span steel portal frame, cladding it in insulated panels and fitting roller-shutter bays, power, lighting and security. Our Pendrick Self Storage building went from bare site to trading unit this way for circa £115,000.

Self-storage looks like the simplest building there is: a slab, a frame, a skin and a row of doors. It is simple, and that's exactly why the few things that matter have to be done right, because there's nothing else to hide them behind.

Our [Pendrick Self Storage](https://www.tatton-projects.co.uk/work/pendrick-self-storage) job went from bare site to trading unit for circa £115,000: a concrete slab, a steel portal frame, insulated cladding and a row of roller-shutter bays. Here is how a building like that comes together, and what to think about before you start. If you're planning one, our [self storage construction](https://www.tatton-projects.co.uk/industrial-units-warehouses) page sets out what we build.

## Before anything is built

A new building needs planning permission. Storage generally falls within use class B8, storage or distribution, but check the position for your site with the council or a planning consultant, including any conditions on hours, access and parking. Customers will be arriving in cars and vans, so the access and turning space need to work as well as the building does.

Then the ground. A portal frame puts its load down through each column into a pad foundation, so what is under the site decides how big those pads are and how deep they go. A site investigation and a structural engineer's design come before anything else. Made ground, soft spots or old foundations from a previous use all change the answer.

Drainage needs thought early too. A big roof sheds a lot of water quickly, and where it goes, and how fast it's allowed to go there, can be limited by the council or the water company.

## The slab carries the business

Everything in a storage building sits on the slab, so it has to be flat and level. Roller shutters close down onto it, and any internal partitions set out from it. A slab that wanders means doors that don't seal and a building that never quite looks right.

A few details are much easier to get right before the concrete goes in than after:

- The holding-down bolts for the steel columns, set accurately in the pads, because the frame is built to them
- Ducts for power to the shutters, lighting and security, cast in rather than chased in later
- A damp-proof membrane under the slab, because stored goods and damp don't mix
- Falls at the door thresholds, so rain runs out of the bays rather than in
- The edge detail where the cladding meets the slab

> On a storage building the slab and the bolts are what everyone else builds to. Get them wrong and every trade after you inherits the mistake.

## Frame and cladding

A steel portal frame is a series of columns and rafters with rigid joints at the eaves and the apex. It's fabricated off site to the engineer's design and bolted together on site. The point of it is a clear span with no internal columns, which is why it suits storage so well: the space inside can be divided however the operator wants.

[image:pendrick-02-steel-frame.jpg]
[caption:The steel portal frame at Pendrick Self Storage]

The skin is insulated cladding: composite panels with a steel face either side of an insulating core, fixed to the frame on the roof and walls. Compared with single-skin sheeting, insulated panels keep the temperature inside steadier and cut down condensation, which is the complaint you don't want from someone whose boxes have been dripped on. The panel specification, including how the core behaves in a fire, is worth checking with your insurer before anything is ordered.

## Doors, services and opening

The roller-shutter bays are what the customer actually uses. Each opening is framed in steel, so the shutter sizes need fixing early because they set out the framing. Shutters can be manual or powered, and powered ones need a supply to each door. Bollards or kerbs in front of the doors cost far less than replacing a shutter someone has reversed into.

Beyond that, the operator will have their own views on lighting, security, access control and signage, and they all need power and data routes planned from the slab up. A new building also needs building regulations approval, and the completion certificate should be in hand when it opens.

## Starting your own

Not every storage scheme needs a new building. Converting an existing building is another route, and that's covered on our [building conversions](https://www.tatton-projects.co.uk/building-conversions) page. If you're building new, send us the site plan, any planning drawings and what you want the building to do, and you'll get a straight answer on cost and buildability from the person who would run the job. The rest of our commercial work is on our [services](https://www.tatton-projects.co.uk/services) page.`
  },

  {
    slug: "office-to-residential-class-ma",
    title: "Office to residential: what Class MA permitted development allows",
    seoTitle: "Class MA Permitted Development Explained",
    summary: "What Class MA permitted development allows for turning offices into homes, why prior approval and building regulations still apply, and what to check.",
    metaDescription: "Class MA permitted development for office to residential: what it allows, why prior approval and Building Regulations still apply, and what to check.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Conversions",
    readTime: "4 min",
    image: "",
    featured: false,
    body: `When an office building stops letting, turning it into flats is usually one of the first ideas on the table. The planning shortcut tends to get discussed first and the building itself last. I'd argue it should be the other way round, because the building is what decides whether the scheme works.

This is a builder's overview, not planning or legal advice. Class MA has been amended since it was introduced, so read the current rules on GOV.UK or the Planning Portal, and speak to your council or a planning consultant before you buy or commit.

## What Class MA is

Class MA is a permitted development right in England. It allows a building in Class E use, the commercial, business and service class that includes offices, to change to residential use without a full planning application. Instead, you apply to the council for prior approval.

It comes with conditions. Some relate to the building's recent use, and some buildings and locations are excluded altogether, including listed buildings. Councils can also remove the right in parts of their area with an Article 4 direction. Check all of these for your building before you count on the route.

It's also worth being clear about what Class MA covers. It's a right to change the use. Changes to the outside of the building, such as new windows, balconies or extra floors, may well need planning permission in the usual way.

## What prior approval looks at

Prior approval isn't a rubber stamp. The council considers a set list of matters, including transport, contamination, flood risk, noise from nearby commercial uses on the people who will live there, and whether every habitable room has adequate natural light. Others apply depending on the building and where it is.

Natural light is the one that catches office buildings out. Office floors are often deep, with windows round the outside and a dark middle. In a flat, bedrooms and living rooms need daylight, so the middle of the floor ends up as bathrooms, storage and corridors. On some floor plates there simply isn't enough window to go round.

Homes created through permitted development also have to meet the nationally described space standard. So the number of flats is set by floor area and windows, not by how many you can fit on a drawing.

> Prior approval tells you the council accepts the principle. It tells you nothing about whether the building can meet building regulations as homes.

## Building regulations still apply

Turning a building into dwellings counts as a material change of use under the building regulations. That brings in a long list of requirements for the new homes, including fire safety, sound insulation, ventilation, energy efficiency and drainage. This is where most of the cost and most of the design work sit.

**Fire.** An office is designed for people who are awake and leave together. Flats are designed for people who are asleep. Each flat is normally its own fire compartment, the common stairs and corridors need protecting, and flat entrance doors need to be fire-resisting and self-closing. An office with open floors and a single stair may need significant work to get there.

**Taller buildings.** If the building is at least 18 metres high or has at least seven storeys, and will contain two or more homes, it is likely to be a higher-risk building under the Building Safety Act 2022. Building control then sits with the Building Safety Regulator, and its approval is needed before work starts. That adds design time and scrutiny, so allow for it from the beginning.

**Sound.** Office floors were never built to stop sound between neighbours. Separating floors and walls between flats need upgrading to meet the regulations, and sound testing before completion is normally required.

**Services and drainage.** Offices have toilets in the core. Flats need a kitchen and bathroom each, spread across the floor, and drainage needs a fall. Whether you can get those falls within the floor-to-ceiling height, without stepping floors, is often the question that decides the layout. Each flat also needs its own heating, hot water, ventilation and metering.

## What I'd look at before buying

Before anyone gets attached to a unit count, I'd look at:

- Floor plate depth and where the windows are
- Floor-to-ceiling heights, for drainage falls and services
- The number, width and position of the stairs
- The structure, and whether it can take new partitions, screeds and plant
- The condition of the roof, windows and facade
- Asbestos, in any building old enough to contain it

Sometimes the honest answer is that the building works better as offices, refurbished and relet. That route is covered in [refurbishing a vacant office floor to let it faster](https://www.tatton-projects.co.uk/blog/refurbishing-an-office-to-let).

## Send us the floor plans

If you're weighing up a conversion, send us the floor plans, elevations, the address and some photos. We'll tell you whether the floor plate works for homes, what the building regulations side is likely to involve, and what we'd want surveyed before anyone commits to a number. [Pre-construction work](https://www.tatton-projects.co.uk/blog/pre-construction-services-explained) is where a scheme like this is won or lost, and more on how we handle change of use is on our [building conversions](https://www.tatton-projects.co.uk/building-conversions) page.`
  },

  {
    slug: "stockport-office-fit-out-case-study",
    title: "A glass boardroom, oak floors and a red stair: a Stockport office fit-out",
    seoTitle: "Stockport office fit-out: a case study",
    summary: "A circa £125K Stockport office fit-out: a frameless glass boardroom, wide-board oak, recessed linear lighting and a double-height stair with a red wall.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Case study",
    readTime: "4 min",
    image: "images/stockport-office-01-boardroom.jpg",
    featured: false,
    body: `The Stockport office fit-out came in at circa £125,000, and most of what you notice about it comes down to four things: a frameless glass boardroom facing the street, wide-board oak flooring, recessed linear lighting, and a double-height stair with a red feature wall.

None of those is unusual on its own. What makes them work is that each one depends on the trades before it being accurate, and that's worth understanding if you're planning a floor like it. The full project is on our [Stockport office](https://www.tatton-projects.co.uk/work/stockport-office) page. It's a different job from our Stockport service centre, which was a public-facing service floor.

## The boardroom facing the street

Frameless glass partitions are panels of safety glass held in slim channels at the floor and ceiling, with clear joints between panels and no vertical frames. They look effortless and they're anything but forgiving. A frameless system shows every deviation in the floor and ceiling it sits between, so both need to be flat and true before the glass is measured, and the head detail has to allow for slight movement in the structure above.

Acoustics are the next question. How well a glass room keeps a conversation in depends on the glass specification and, more often, on the weak points: the door, the seals and the ceiling void above. Sound travels over the top of a partition through a shared ceiling void unless something stops it there.

Then there's manifestation, the marking on the glass at eye level. On large areas of glazing that people could walk into, it's a requirement rather than a design choice, so it's best designed in from the start as a pattern, a band or a logo rather than stuck on as an afterthought.

A boardroom that faces the street is also on show to everyone outside. That suits a business that wants to be seen, but it raises the question of privacy for confidential meetings, which is worth answering at design stage rather than after the first one.

## Wide-board oak in an office

Wide boards move more than narrow ones as humidity changes, which is why engineered boards, with an oak top layer on a stable core, are the usual choice for wide formats.

Timber goes down late and needs the right conditions: a dry, flat subfloor, the boards acclimatised in the space with the heating running, and expansion gaps at the edges hidden under the skirting. A screed that hasn't dried out properly is the classic way to ruin a timber floor, so moisture testing comes before laying.

Power and data floor boxes need setting out before the boards go down. Nobody wants to cut into finished oak to add a socket later. And once it's laid, the floor needs protecting until the last trade has left.

## Recessed linear lighting

Lines of light set into a ceiling only look right if they run true. That means setting them out against the room and the furniture layout before the ceiling goes up, with enough void depth for the fittings and access to the drivers for maintenance.

The ceiling is also where everything else wants to be: smoke detectors, sprinkler heads where the building has them, air-conditioning grilles, speakers and emergency lighting. On a floor with feature lighting, a reflected ceiling plan agreed before first fix is what stops a detector landing in the middle of a light line.

> Glass, oak and light lines are the last things fitted and the first things noticed. Each one shows up any inaccuracy in the work underneath it.

## The stair and the red wall

A double-height space is the one part of a floor that everyone sees from two levels, and a strong colour makes it the focal point.

[image:stockport-office-04-stair.jpg]
[caption:The double-height stair and red feature wall at the Stockport office]

Strong colours are less forgiving than neutrals. They usually need more coats and better preparation to get an even finish, and any unevenness in the wall shows under directional light. A double-height wall also means working at height, so the access needs planning around the stair rather than improvising at the end.

## What it cost, and what to take from it

The job came in at circa £125,000. On our [cost guide](https://www.tatton-projects.co.uk/costs), standard Cat B runs from £70 to £110 per sq ft and high-specification Cat B from £110 to £180 and upwards. Frameless glazing, timber floors and feature lighting are exactly the kind of items that move a fit-out up that scale.

The lesson from a job like this is to settle these details early. They go in last, but they need deciding before the trades that come first.

If you have a floor in mind, send us the plan and a sense of what you want the space to say about the business. We'll do a feasibility appraisal on any office floor, free, and tell you where the money is best spent. More is on our [office fit-out](https://www.tatton-projects.co.uk/office-fit-out-manchester) page, and there's another case study in [inside the Sentric Music fit-out](https://www.tatton-projects.co.uk/blog/sentric-music-cat-b-fit-out-liverpool).`
  },

  {
    slug: "fire-safety-in-office-fit-outs",
    title: "Office fire compartmentation in a fit-out: fire stopping, fire doors and sign-off",
    seoTitle: "Office Fire Compartmentation & Fire Stopping",
    summary: "Office fire compartmentation and fire stopping in a fit-out: compartments, penetrations, fire doors, alarms, escape routes and the paperwork at sign-off.",
    metaDescription: "Office fire compartmentation in a fit-out: fire-resisting compartments, fire stopping round every penetration, fire doors and the paperwork at sign-off.",
    date: "2026-10-17",
    updated: "2026-12-15",
    author: "Dave Groom",
    category: "Regulations",
    readTime: "5 min",
    image: "images/stockport-01-floor.jpg",
    featured: false,
    faqTitle: "Office fire compartmentation questions",
    faqs: [
      ["What is office fire compartmentation?", "Dividing a building into fire-resisting compartments, with walls, floors and doors that hold back fire and smoke for a set time so people can escape. In a multi-let office, the floors between tenancies, the stair cores and the service risers are commonly compartment lines."],
      ["What is fire stopping in an office fit-out?", "Sealing the gaps and penetrations where cables, pipes and ducts pass through fire-resisting walls and floors, using a product tested for that wall and that service, installed to the manufacturer's tested detail, photographed, logged in a register and inspected before the ceiling closes."],
      ["Does a fit-out need fire dampers and cavity barriers?", "Often. Where ductwork crosses a compartment line it usually needs a fire damper, and ceiling voids and raised floors can need cavity barriers so fire and smoke can't spread unseen through hidden spaces. The fire strategy and building control set the requirement."],
      ["What fire safety paperwork should I get at the end of a fit-out?", "The building control completion or final certificate, fire alarm and emergency lighting commissioning certificates, the electrical installation certificate, the fire stopping register with photographs, fire door certification, and as-built drawings showing compartment lines and fire doors."]
    ],
    body: `Office fire compartmentation divides a building into fire-resisting compartments, with walls, floors and doors that hold back fire and smoke for a set time so people can escape. A fit-out must not breach them: every cable, pipe or duct passing through a compartment wall or floor needs fire stopping, and fire doors must close and seal.

Fit-outs change a building's fire safety whether anyone intends them to or not. New walls change escape routes, new cables and ducts pass through fire-resisting construction, and new rooms need covering by the alarm. Most of it ends up hidden above a ceiling or under a floor, which is exactly why it needs care.

This is a builder's view of what has to happen. The building's fire strategy, your fire engineer and building control set the actual requirements, and the government's guidance, Approved Document B, is published on GOV.UK.

## Compartments, and why the fit-out mustn't breach them

Buildings are divided into compartments by fire-resisting walls and floors, so that a fire is held in one area long enough for people to get out and for the fire service to do its job. In a multi-let office building, the floors between tenancies, the stair cores and the service risers are commonly compartment lines.

A fit-out rarely builds new compartment walls, but it constantly goes through existing ones. Cable trays, pipes and ductwork pass through riser walls and floors, and every hole is a breach until it's properly sealed. Where ductwork crosses a compartment line it usually needs a fire damper. Ceiling voids and raised floors can need cavity barriers, so fire and smoke can't run unseen through the hidden spaces.

Know which walls on your drawings are doing a fire job and which aren't. A glass meeting room is often just a room. The wall between your floor and the stair core is part of the building's life safety, and it should be marked as such on every drawing that goes to site.

## Fire stopping: the work nobody sees

Fire stopping is the sealing of gaps and penetrations in fire-resisting construction. It sounds simple, and it's where a lot of buildings go wrong.

- The product has to be tested for that type of wall or floor and that type of service. A sealant that works around a cable may not work around a plastic pipe, which usually needs a collar or wrap that swells shut in a fire.
- It has to be installed exactly as the manufacturer's tested detail shows, by people trained to do it.
- Each penetration should be photographed before it's covered, labelled, and logged in a register with its location, the product used and who installed it.
- It should be inspected before the ceiling closes. Once the tiles are in, nobody looks again until there's a survey or a fire.

> Good fire stopping is boring to look at. Bad fire stopping is invisible until the day it matters.

## Doors, escape routes, alarms and lighting

**Fire doors** are tested and certified as a complete doorset: leaf, frame, seals, hinges, closer and any glazing. Swap one part for something uncertified and it's no longer the door that was tested. Gaps around the leaf matter, and a fire door should only be held open by a device that releases it when the alarm sounds.

**Escape routes** change with a new layout. More walls can lengthen travel distances, and a new room you can only leave by passing through another room, known as an inner room, has its own rules. These are the things building control will check.

**Detection and alarm** coverage has to follow the new layout, with detectors and sounders in new enclosed rooms as the system design requires. The fit-out usually ties into the base-build alarm, often through the landlord's own alarm contractor, which is one reason the landlord will want to see your drawings under a [licence to alter](https://www.tatton-projects.co.uk/blog/licence-to-alter-office-fit-out). **Emergency lighting** has to cover the new layout and escape routes too.

## Keeping the building safe while the work goes on

If the building is occupied, the fire strategy has to work every day of the job, not just at handover. I've written about [building around a business that cannot close](https://www.tatton-projects.co.uk/blog/building-around-a-business-that-cannot-close), and fire is the part people underestimate. In practice:

- Hot works only under permit, with a check of the area afterwards
- Detectors in the work zone isolated only under permit, and reinstated before the end of each shift
- Any penetration left open at the end of the day temporarily sealed
- Fire doors kept closed, never wedged for a delivery
- Packaging and combustible waste removed daily
- Escape routes kept clear and signed through or around the works

Whoever is responsible for fire safety in the building needs to know about the works before they start. Their fire risk assessment should be kept under review, and a fit-out is exactly the kind of change that calls for a fresh look.


Which fit-out work needs approval, and why offices must use a full plans application, is in [does an office fit-out need Building Regulations approval?](https://www.tatton-projects.co.uk/blog/office-fit-out-building-regulations)

## Sign-off: what you should be handed

At the end you should receive the building control completion certificate, or a final certificate if a registered building control approver was used; commissioning certificates for the fire alarm and emergency lighting; the electrical installation certificate; the fire stopping register with photographs; fire door certification; and as-built drawings showing compartment lines and fire doors. Building regulations also require fire safety information about the work to be passed to the person responsible for the building.

If you're planning a fit-out, send us the floor plan and whatever the landlord has on the base-build fire strategy. We'll tell you what your layout means for it before you commit, and more on how we run fit-outs is on our [office fit-out](https://www.tatton-projects.co.uk/office-fit-out-manchester) page.`
  },

  {
    slug: "choosing-a-commercial-refurbishment-contractor",
    title: "Choosing a contractor for a commercial refurbishment",
    seoTitle: "How to choose a commercial refurbishment contractor",
    summary: "What to check before you appoint a commercial refurbishment contractor: accreditations such as Constructionline, insurance, references and who runs it.",
    date: "2026-10-17",
    author: "Dave Groom",
    category: "Advice",
    readTime: "4 min",
    image: "images/stockport-06-openplan.jpg",
    featured: false,
    body: `Commercial refurbishments are usually bought by people whose day job is something else: a facilities manager, an operations director, a practice manager, a business owner. The contractor you choose decides how much of your time the job takes up, as much as what it costs.

If you're a homeowner, the list in [questions to ask a builder before you sign](https://www.tatton-projects.co.uk/blog/questions-to-ask-a-builder-before-you-sign) is a better starting point. This one is for commercial buildings, where the checks are a little different.

## What accreditations tell you, and what they don't

Accreditations are a quick way to rule contractors out. They're a poor way to rule one in.

**Constructionline** is a pre-qualification register. Contractors submit their company details, insurances, finances, health and safety information and policies, which are checked against a standard question set, so a buyer can see them without sending out their own questionnaire every time. It has several levels, and the higher ones, Gold among them, involve more checks. We hold Constructionline Gold.

**Trade body membership**, such as the Federation of Master Builders, which we belong to, shows a contractor is prepared to be held to a standard.

**CSCS cards** show that the people on site have the training and qualifications for the work they're doing. Ask whether everyone on your job, subcontractors included, will carry one.

What none of these tell you is whether the contractor is any good at your kind of job, or whether the person running it will be.

## Insurance and financial standing

Ask to see certificates, not just a list:

- **Employer's liability**, which most employers are required by law to hold
- **Public liability**, at a level that suits your building and what's around it
- **Contract works** cover for the work in progress
- **Professional indemnity**, if the contractor is taking on design, as in design and build

Check the dates and limits against what your contract asks for. In a leased building, check with the landlord how their building insurance treats works being carried out.

Look at the contractor's accounts at Companies House, and think about the size of your job against the size of their business. A job that is very large for a small contractor stretches their cash flow. A job that is very small for a large one tends to get whoever happens to be free.

## Track record and references

Ask for finished jobs like yours, not just in type but in the conditions they were done under. An occupied building, a listed one, out-of-hours working, a tight city-centre site: each changes how a job is run. Ask for the value of each one.

Then call the client. Don't ask whether they were happy. Ask what went wrong and how the contractor dealt with it, because something goes wrong on every job and the answer tells you more than any brochure. If you can, walk round one of their live sites. How tidy it is, and how well it's separated from everyone else, says a lot.

Our finished projects are on our [work page](https://www.tatton-projects.co.uk/work), with their real values. Since 2020 we've delivered more than 110 projects and £8m of work.

> Accreditations tell you a contractor has the paperwork. Their last client tells you what happens when the job goes wrong.

## Who runs the job

This is the question that matters most and gets asked least. In many firms, the person who wins the work hands it on to a contracts manager and a site manager you've never met. Ask to meet the people who will actually run your job before you sign, and ask how many other jobs they'll be running at the same time.

Ask how health and safety will be managed too. Under CDM 2015, commercial clients have duties of their own, including making sure a principal designer and a principal contractor are appointed where more than one contractor will be involved. A good contractor will explain how the construction phase plan works on your job without being asked twice. The Health and Safety Executive publishes guidance on what applies to you.

At Tatton, the person who prices the job is the person who runs it on site. We're owner-managed, and that's deliberate.

## Getting a price from us

Send us the drawings or a scope, the address, and how the building will be used while the work is going on. You'll get a price, and you'll have met the person who would run the job. If you're comparing several, [how to compare builders' quotes like for like](https://www.tatton-projects.co.uk/blog/how-to-compare-builders-quotes) will help. More on our commercial work is on our [commercial refurbishment in Manchester](https://www.tatton-projects.co.uk/commercial-refurbishment-manchester) and [office fit-out in Altrincham](https://www.tatton-projects.co.uk/office-fit-out-altrincham) pages.`
  },

  {
    slug: "office-fit-out-cost-per-square-foot-manchester",
    title: "What an office fit-out actually costs per square foot in Manchester",
    seoTitle: "Office Fit Out Cost Manchester: £45–£180/sq ft",
    summary: "What an office fit-out costs in Manchester in 2026: Cat A £45–£70/sq ft, Cat B £70–£180+, plus 10–25% in an occupied building, and what moves it.",
    metaDescription: "Office fit out cost in Manchester, 2026: Cat A £45–£70/sq ft, Cat B £70–£110, high-spec £110–£180+, plus 10–25% in an occupied building.",
    date: "2026-07-14",
    updated: "2026-12-08",
    author: "Dave Groom",
    category: "Cost",
    readTime: "6 min",
    image: "images/sentric-01-lounge.jpg",
    featured: true,
    faqTitle: "Office fit out cost in Manchester: quick answers",
    faqs: [
      ["How much does an office fit out cost in Manchester?", "As a 2026 guide, £45 to £70 per sq ft for a Cat A refresh, £70 to £110 for a standard Cat B and £110 to £180 or more for a high-specification Cat B, excluding VAT and furniture."],
      ["What is the biggest cost in an office fit out?", "Mechanical and electrical. It is the biggest line and the one clients understand least, and a cheap quote is almost always one that has missed something in the M&E."],
      ["Does staying in the building cost more?", "Usually 10 to 25 per cent more, for out-of-hours work, phased handbacks and keeping routes separate. Our Stockport service centre, circa £175,000, was fitted out without closing for a day."],
      ["Where are the rest of the rates?", "Our [cost guide](https://www.tatton-projects.co.uk/costs) has the full table, and [office construction cost per square metre](https://www.tatton-projects.co.uk/blog/office-construction-cost-per-square-metre) covers metric rates."],
      ["Who runs the fit-out?", "We're commercial refurbishment and fit-out contractors based in Altrincham, working across Manchester. More is on our [office fit-out in Manchester](https://www.tatton-projects.co.uk/office-fit-out-manchester) and [commercial refurbishment](https://www.tatton-projects.co.uk/commercial-refurbishment-manchester) pages."]
    ],
    body: `An office fit-out in Manchester costs £45 to £70 per square foot for a Cat A refresh, £70 to £110 for a standard Cat B and £110 to £180 or more for a high-specification Cat B, all-in, excluding VAT and furniture. Working around staff in an occupied building typically adds 10 to 25 per cent.

Nobody in this industry publishes prices. I've never understood it. You end up with a client who has a floor, a budget in their head, and no way of knowing whether the two are in the same postcode until they've spent three weeks getting quotes.

So here are the numbers we're working to in 2026.

## The working ranges

These are all-in rates per square foot, excluding VAT and excluding furniture.

- **Cat A refresh** — £45 to £70 per sq ft. Ceilings, lighting, raised floor, basic M&E, decoration. Landlord specification, ready to let.
- **Standard Cat B** — £70 to £110 per sq ft. Partitions, meeting rooms, tea point, carpet, cabling, some joinery. What most businesses actually buy.
- **High-specification Cat B** — £110 to £180 per sq ft and upwards. Bespoke joinery, feature lighting, acoustic treatment, terrazzo, bespoke seating.

> If someone quotes you a single figure without seeing the floor, the building's services and the landlord's licence to alter, they are guessing. It might be a good guess. It is still a guess.

## What moves the number

The specification matters less than people expect. These five things matter more.

**The building's existing services.** A floor with good, recent M&E is a completely different job from one where the air conditioning is twenty years old and the incoming power won't take another forty desks. This is the single biggest swing, and it is invisible on a floor plan.

**Whether the building is occupied.** Working around a live business costs more — out-of-hours labour, phased handbacks, dust and route separation, security. It is worth every penny if the alternative is moving your staff out for three months, but it needs to be in the budget from day one, not discovered halfway through.

**Ceiling height and structure.** Low soffits mean services fight each other. Every clash is a variation.

**Access.** A city-centre floor with one goods lift and a two-hour delivery window is a different programme from a business park unit you can back a wagon up to.

**How well the design is resolved before you start.** This is the one clients control completely, and the one that costs them most when it goes wrong.

## Where the money actually goes

On a typical £110 per sq ft Cat B, roughly:

- Mechanical and electrical — 30 to 40 per cent
- Partitions, doors and glazing — 15 per cent
- Ceilings and lighting — 12 per cent
- Flooring — 8 per cent
- Joinery and tea points — 10 per cent
- Preliminaries, management and profit — the rest

The interesting line is M&E. It is the biggest cost, it is the one clients understand least, and it is the one where a cheap quote is almost always a quote that has missed something.

## The honest advice

Get a measured survey and a proper cost plan before you commit to a lease length or a fit-out budget. It costs a fraction of the job and it is the difference between a number you can hold and a number that grows.

We'll do a feasibility appraisal on any floor and tell you what it will really cost — including telling you when the building is wrong for you. That advice is free, and we would rather give it before you sign than after.`
  },

  {
    slug: "mees-epc-changes-what-landlords-need-to-do",
    title: "Your building is EPC E. Here's what that actually means for letting it",
    seoTitle: "EPC E buildings: what MEES means for letting",
    summary: "MEES turned energy performance from a nice-to-have into a legal condition of letting. What the rules require, what the work costs, and when to do it.",
    date: "2026-06-20",
    author: "Dave Groom",
    category: "Landlords",
    readTime: "5 min",
    image: "",
    featured: true,
    body: `Most landlords I speak to know their EPC rating. Far fewer have worked out what it now stops them doing.

The Minimum Energy Efficiency Standards regime made energy performance a condition of letting rather than a piece of paperwork. A sub-standard building cannot lawfully be let, and the standard has been tightening. That turns an aesthetic decision into a legal one — and a building that cannot be let is a building that cannot earn.

## The practical position

If you own commercial property and the rating is weak, you have three options and only one of them is good.

- **Do nothing and hope.** Your building sits empty or you carry enforcement risk. Neither is cheap.
- **Wait until the tenant leaves and rush it.** You pay a premium for speed and you lose rent during the works.
- **Do it in a planned void, alongside a Cat A refresh you were going to fund anyway.** Half the cost, none of the panic.

> The third option is available to nearly everyone and almost nobody takes it, because energy work gets deferred until it becomes urgent.

## What the work usually is

People imagine solar panels and heat pumps. Usually it is far less dramatic.

- Lighting — swapping to LED with proper controls is the fastest, cheapest single improvement in most buildings
- Heating and cooling controls — often the plant is fine and the controls are the problem
- Fabric — insulation where it is accessible, draught sealing, glazing where it is genuinely failing
- Metering and building management, so the improvements are actually evidenced

The order matters. Doing the cheap, high-impact items first often gets you over the line without touching the expensive ones.

## The number

For a typical older office floor, moving from a weak rating to a compliant one usually sits in the low tens of thousands rather than the hundreds. It is almost always less than one void period.

## When to do it

Now, if the building is empty. At the next break or expiry, if it is not. The worst time is when a tenant is signed and waiting.

Get it assessed before your next void, not during one. We survey the building, tell you what the rating costs to fix, and do the work — and if it makes more sense to combine it with a Cat A refresh, we will say so.`
  },

  {
    slug: "building-around-a-business-that-cannot-close",
    title: "How to fit out a building without closing it",
    summary: "Hotels selling rooms, care homes with residents in bed, a service floor with ninety staff at their desks. What it actually takes to build around a live operation.",
    date: "2026-05-30",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "5 min",
    image: "images/stockport-01-floor.jpg",
    featured: false,
    body: `The question I get asked most often by commercial clients is not about price. It is: *can you do this without shutting us down?*

The answer is almost always yes, and it is most of what we do. But it changes how the job is built, and it needs to be planned in from the first appraisal rather than bolted on later.

## What actually changes

**The programme runs backwards.** On an empty floor you sequence by trade — strip out, then services, then partitions. In an occupied building you sequence by zone, and each zone has to come back into use complete. That means services, partitions, ceilings, power and data all landing in the same small area before you move on.

**The noisy work moves.** Core drilling, cutting, anything that carries through structure — that goes out of hours. Which means the programme has to be costed with out-of-hours labour in it from the beginning.

**Separation is not optional.** Dust, noise, route and fire separation between the works and the operation has to hold every single day. Not most days.

**Fire strategy stays live throughout.** This is the one that catches people. Escape routes, alarm coverage and compartmentation must be maintained at every stage of the works, not just at handover.

## What it looks like in practice

We fitted out a large public-facing service centre in Stockport with over ninety staffed positions. The building never closed. The public came through the doors every day of the programme.

[image:stockport-02-positions.jpg]
[caption:Ninety-plus service positions, brought back online in batches]

Positions came back online in batches — powered, cabled, screened and tested before anyone sat down at them. Heavy work ran outside opening hours. The separation between the works and the public held for the whole job.

We have done the same in hotels that kept selling rooms, in care homes with residents in the rooms next door, and in retail units inside malls that traded throughout.

> A [care home](/healthcare-fit-out) is the hardest version of this. Residents are elderly, often frail, frequently unsettled by change — and they live there. Everything is phased, everything is sealed, and noise is confined to windows in the day when people are up.

## What to ask a contractor

If you are getting quotes for work in an occupied building, ask these:

- How will you sequence the handbacks, and what is complete at each stage?
- What work is out of hours, and is that in your price or is it a variation?
- How is the fire strategy maintained during the works?
- Who is on site managing the separation day to day?

If they cannot answer clearly, the price is not comparable to one from someone who can.`
  }

  /* ═══════ TEMPLATE — copy from the comma to the closing brace ═══════

  ,{
    slug: "url-friendly-name-with-hyphens",
    title: "",
    summary: "",
    date: "2026-01-01",
    author: "Dave Groom",
    category: "Fit-out",
    readTime: "4 min",
    image: "",
    featured: false,
    body: `Write the post here.

## A heading

A paragraph.

- A bullet
- Another bullet

> A quote worth pulling out.

[image:some-photo.jpg]
[caption:What the photo shows]`
  }

  ══════════════════════════════════════════════════════════ */

];
