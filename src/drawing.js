// The monster, drawn once; monster.css moves its parts. Its feet stand at 32/62.
export default `<svg viewBox="0 0 64 64" width="56" height="56">
<g class="m-puff"><circle cx="20" cy="60" r="5"/><circle cx="44" cy="60" r="5"/><circle cx="26" cy="61" r="4"/><circle cx="38" cy="61" r="4"/><circle cx="14" cy="61" r="3"/><circle cx="50" cy="61" r="3"/></g><g class="m-all">
<g class="m-leg m-leg-a"><path d="M25 46v11"/><ellipse cx="23.5" cy="59" rx="6" ry="3.2"/></g>
<g class="m-leg m-leg-b"><path d="M39 46v11"/><ellipse cx="40.5" cy="59" rx="6" ry="3.2"/></g>
<g class="m-body">
<g class="m-hand m-hand-a"><path d="M14 35Q3 20 8 0"/><circle cx="8.5" cy="-2.5" r="4"/></g><g class="m-hand m-hand-b"><path d="M50 35Q61 20 56 0"/><circle cx="55.5" cy="-2.5" r="4"/></g>
<g class="m-arm m-arm-a"><path d="M13.5 36q-5 4-5.5 10"/><circle cx="8" cy="46.5" r="3.2"/></g>
<path class="m-horn" d="M20 14Q13 10 14.5 2.5q7 2.5 10.5 9zM44 14q7-4 5.5-11.5-7 2.5-10.5 9z"/>
<path class="m-fur" d="M32 7.5l3 2.3 3.8-1.2 1.7 3.2 4.2.6.3 3.9 3.6 2.2-.9 3.7 2.8 3.2-2 3.2 2.3 3.9-2.7 2.6 1.3 4.2-3.2 1.8-.2 4.2-3.9.6-1.7 3.7-3.9-.7-2.7 2.8-1.8-1.6-1.8 1.6-2.7-2.8-3.9.7-1.7-3.7-3.9-.6-.2-4.2-3.2-1.8 1.3-4.2-2.7-2.6 2.3-3.9-2-3.2 2.8-3.2-.9-3.7 3.6-2.2.3-3.9 4.2-.6 1.7-3.2 3.8 1.2z"/>
<ellipse class="m-belly" cx="32" cy="42" rx="10.5" ry="8"/>
<g class="m-face">
<g class="m-eyes"><ellipse class="m-white" cx="24.5" cy="25" rx="6.8" ry="7.6"/><ellipse class="m-white" cx="39.5" cy="25" rx="6.8" ry="7.6"/>
<g class="m-gaze"><g class="m-pupils"><circle cx="25.5" cy="26" r="3.5"/><circle cx="38.5" cy="26" r="3.5"/><circle class="m-spark" cx="26.8" cy="24.5" r="1.2"/><circle class="m-spark" cx="39.8" cy="24.5" r="1.2"/></g></g></g>
<path class="m-lids" d="M17 25.5a7.5 8.3 0 0 1 15 0zM32 25.5a7.5 8.3 0 0 1 15 0z"/>
<ellipse class="m-wink-lid" cx="39.5" cy="25" rx="7.6" ry="8.4"/><path class="m-wink" d="M33.5 25.5q6 4 12 0"/><g class="m-cheeks"><circle cx="18" cy="34.5" r="3.6"/><circle cx="46" cy="34.5" r="3.6"/></g>
<g class="m-goggles"><path d="M10.500 23.5h43" stroke="#5A3A22" stroke-width="3.5"/><circle cx="24.5" cy="25" r="8.6"/><circle cx="39.5" cy="25" r="8.6"/><path d="M20 21.5l3-2.5M35 21.5l3-2.5" stroke="#FFF" stroke-width="1.6" stroke-linecap="round"/></g>
<path class="m-shut" d="M18.5 26q6 4.5 12 0M33.5 26q6 4.5 12 0"/>
<path class="m-brows" d="M17.5 16.5l11.5 6M46.5 16.5l-11.5 6"/>
<path class="m-smile" d="M27 36q5 4.5 10 0"/><path class="m-tooth" d="M33.2 38l3-1 -.3 3.3z"/>
<ellipse class="m-shout" cx="32" cy="38" rx="3.6" ry="4.2"/><path class="m-flat" d="M27 37.5h10"/><path class="m-grim" d="M27 39q5-4 10 0"/></g>
<g class="m-wear m-santa"><path d="M16 15Q21 2 34 2.5q11 .8 17 10l-3.2 2.4q-3.6-5.3-9-6.4 3.2 3.4 3.7 7.5z" fill="#D62828" stroke="#12161C" stroke-width="1"/><path d="M15.5 15.5q16.5-5 32.5 0" stroke="#FFF" stroke-width="4.6" stroke-linecap="round" fill="none"/><circle cx="50" cy="14.5" r="3.4" fill="#FFF" stroke="#D9DDE3" stroke-width=".8"/></g>
<g class="m-wear m-shades"><path d="M15 23h34" stroke="#12161C" stroke-width="2"/><path d="M16.5 21.5h14v4.5q-.5 5-7 5t-7-5zM33.5 21.5h14v4.5q-.5 5-7 5t-7-5z" fill="#12161C"/><path d="M19 23.6l3.5-.1M36 23.6l3.5-.1" stroke="#FFF" stroke-width="1.3" stroke-linecap="round" opacity=".7"/></g>
<g class="m-wear m-party"><path d="M25 11L32 -9 39 11z" fill="#FFC23D" stroke="#12161C" stroke-width="1"/><path d="M27.6 3.4l7 2.2M29.6 -2.4l4.6 1.4" stroke="#F0406C" stroke-width="2.2"/><circle cx="32" cy="-9.5" r="2.8" fill="#2BB673"/><path d="M27 11.5q5 -2.4 10 0" stroke="#12161C" stroke-width="1" fill="none"/></g>
<g class="m-wear m-crown"><path d="M21 13.5l-1.5-11 6.2 5.6L32 -.5l6.3 8.6 6.2-5.6-1.5 11z" fill="#FFCB2E" stroke="#B8860B" stroke-width="1" stroke-linejoin="round"/><circle cx="32" cy="9.5" r="1.8" fill="#F0406C"/><circle cx="25.5" cy="10.5" r="1.3" fill="#2B8CF0"/><circle cx="38.5" cy="10.5" r="1.3" fill="#2B8CF0"/></g>
<g class="m-wear m-bowtie"><path d="M32 44.5l-8.5-4.5v9zM32 44.5l8.5-4.5v9z" fill="#F0406C" stroke="#12161C" stroke-width="1" stroke-linejoin="round"/><rect x="29.6" y="42.2" width="4.8" height="4.6" rx="1.4" fill="#C2185B" stroke="#12161C" stroke-width="1"/></g>
<g class="m-wear m-scarf" transform="translate(0 2.5)"><path d="M18.5 38.5q13.5 6 27 0l.8 5q-14.3 6.5-28.6 0z" fill="#E53935" stroke="#12161C" stroke-width="1"/><path d="M38 43.5l2 12 5-1.5-2.4-11.5z" fill="#E53935" stroke="#12161C" stroke-width="1"/><path d="M24 40.6v4.8M30 41.8v4.8M36 41.8v4.8M40 55l4.6-1.4" stroke="#FFF" stroke-width="1.6"/></g>
<g class="m-prop m-coil"><ellipse cx="32" cy="48" rx="10" ry="6.5" fill="none" stroke="#8A5A34" stroke-width="2.4"/><ellipse cx="32" cy="48" rx="7" ry="4.4" fill="none" stroke="#A97448" stroke-width="2"/><path d="M41 50q4 4 2 8" fill="none" stroke="#8A5A34" stroke-width="2.2" stroke-linecap="round"/></g><g class="m-prop m-gadget"><rect x="17.5" y="40.5" width="29" height="15.5" rx="5" fill="#2A2F3A" stroke="#12161C"/><rect class="m-screen" x="24.5" y="43" width="15" height="10.5" rx="1.5"/><path d="M21 46.2v4M19 48.2h4" stroke="#F3F4EF" stroke-width="1.5"/><circle cx="43" cy="46.5" r="1.3" fill="#FFC95C"/><circle cx="43" cy="50.5" r="1.3" fill="#FF6B5E"/><circle class="m-thumb-a" cx="18" cy="51" r="3.3"/><circle class="m-thumb-b" cx="46" cy="51" r="3.3"/></g>
<g class="m-prop m-book"><path d="M32 43.5q-7-3.5-14.5-1v13q7.5-2.5 14.5 1 7-3.5 14.5-1v-13q-7.5-2.5-14.5 1z" fill="#FF8A3D" stroke="#B4541A" stroke-linejoin="round"/><path d="M19 41.2q6.5-2 13 1.2 6.5-3.2 13-1.2" fill="none" stroke="#FFF" stroke-width="2"/><path d="M32 43.5v13" stroke="#B4541A"/><path d="M21.5 47.5q4-.8 7 .5M35.5 48q3-1.3 7-.5" fill="none" stroke="#FFE3CC" stroke-width="1.4" stroke-linecap="round"/><path class="m-page" d="M32 42.5q5-3.5 12-1.5l-1-5q-6-2-11 2z" fill="#FFF" stroke="#C9CDD4" stroke-width=".6"/><circle class="m-thumb-a" cx="17.5" cy="50" r="3.3"/><circle class="m-thumb-b" cx="46.5" cy="50" r="3.3"/></g>
<g class="m-arm m-arm-b"><path d="M50.5 36q5 4 5.5 10"/><circle cx="56" cy="46.5" r="3.2"/></g>
</g>
<g class="m-sweat"><path d="M7 20q-3 4 0 5.5 3-1.5 0-5.5zM57 16q-3 4 0 5.5 3-1.5 0-5.5z"/></g>
<g class="m-dust"><circle cx="12" cy="54" r="2.6"/><circle cx="52" cy="50" r="2.2"/><circle cx="17" cy="44" r="1.8"/><circle cx="48" cy="57" r="2.8"/></g>
</g><path class="m-heart" d="M44 34q-9-6-6-11 3-3.5 6 .5 3-4 6-.5 3 5-6 11z"/><g class="m-zzz"><text x="46" y="10">z</text><text x="46" y="10">z</text><text x="46" y="10">z</text></g></svg>`.replace(/\n/g, '');
