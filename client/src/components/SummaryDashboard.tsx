import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { MapPin, DollarSign, Shield, CheckCircle, AlertCircle, Package, Home, Radio, Heart, Car, Droplets, Flame, Warehouse, Zap, Lock, Plane } from "lucide-react";
import type { CountryData } from "./WorldMap";
import { formatFullBudget } from "./BudgetSlider";

interface SummaryDashboardProps {
  selectedCountry: CountryData | null;
  budget: number;
}

interface ProtectionItem {
  name: string;
  cost: number;
  icon: typeof Shield;
  description: string;
  priority: number;
}

const protectionItems: ProtectionItem[] = [
  { name: "Nødradio", cost: 400, icon: Radio, description: "Håndsving FM/DAB radio med lommelygte", priority: 1 },
  { name: "Førstehjælpskasse", cost: 600, icon: Heart, description: "Komplet medicinsk nødsæt", priority: 2 },
  { name: "Nødpakke (72 timer)", cost: 1200, icon: Package, description: "Mad, vand og forsyninger til 3 dage", priority: 3 },
  { name: "Vandfilter & Opbevaring", cost: 2000, icon: Droplets, description: "Vandtanke og rensningssystem", priority: 4 },
  { name: "Ildslukkere & Røgalarmer", cost: 2500, icon: Flame, description: "Brandbeskyttelse til hele hjemmet", priority: 5 },
  { name: "Førstehjælpskursus", cost: 1500, icon: Heart, description: "Certificeret HLR og nødhjælpskursus", priority: 6 },
  { name: "Powerbank System", cost: 4000, icon: Zap, description: "Stor kapacitet solcelle powerstation", priority: 7 },
  { name: "Husforsikring (Udvidet)", cost: 15000, icon: Home, description: "Årlig katastrofedækning inkl. oversvømmelse", priority: 8 },
  { name: "Stormskodder", cost: 45000, icon: Shield, description: "Motoriseret vinduesbeskyttelsessystem", priority: 9 },
  { name: "Nødgenerator", cost: 60000, icon: Zap, description: "20kW helhusgenerator med installation", priority: 10 },
  { name: "Solceller med Batteri", cost: 85000, icon: Zap, description: "10kWh backup batterisystem", priority: 11 },
  { name: "Sikkerhedsrum", cost: 180000, icon: Lock, description: "Forstærket tilflugtsrum i kælderen", priority: 12 },
  { name: "Pansret Køretøj", cost: 450000, icon: Car, description: "Sikkerhedskøretøj til evakuering", priority: 13 },
  { name: "Privat Bunker (Basis)", cost: 750000, icon: Warehouse, description: "Underjordisk tilflugtsrum 25m²", priority: 14 },
  { name: "Luksus Bunker", cost: 3500000, icon: Warehouse, description: "100m² bunker med alle faciliteter", priority: 15 },
  { name: "Evakueringshelikopter", cost: 8000000, icon: Plane, description: "Privat helikopter med pilot på standby", priority: 16 },
  { name: "Elite Bunker Komplex", cost: 55000000, icon: Warehouse, description: "Oppidum-stil NATO-sikret bunker med pool", priority: 17 },
];

const countryNames: Record<string, string> = {
  "4": "Afghanistan",
  "8": "Albanien",
  "12": "Algeriet",
  "20": "Andorra",
  "24": "Angola",
  "28": "Antigua og Barbuda",
  "32": "Argentina",
  "51": "Armenien",
  "36": "Australien",
  "40": "Østrig",
  "31": "Aserbajdsjan",
  "44": "Bahamas",
  "48": "Bahrain",
  "50": "Bangladesh",
  "52": "Barbados",
  "112": "Hviderusland",
  "56": "Belgien",
  "84": "Belize",
  "204": "Benin",
  "64": "Bhutan",
  "68": "Bolivia",
  "70": "Bosnien-Hercegovina",
  "72": "Botswana",
  "76": "Brasilien",
  "96": "Brunei",
  "100": "Bulgarien",
  "854": "Burkina Faso",
  "108": "Burundi",
  "116": "Cambodja",
  "120": "Cameroun",
  "124": "Canada",
  "140": "Centralafrikanske Republik",
  "148": "Tchad",
  "152": "Chile",
  "156": "Kina",
  "170": "Colombia",
  "178": "Congo",
  "180": "Den Demokratiske Republik Congo",
  "188": "Costa Rica",
  "384": "Elfenbenskysten",
  "191": "Kroatien",
  "192": "Cuba",
  "196": "Cypern",
  "203": "Tjekkiet",
  "208": "Danmark",
  "262": "Djibouti",
  "214": "Den Dominikanske Republik",
  "218": "Ecuador",
  "818": "Egypten",
  "222": "El Salvador",
  "226": "Ækvatorialguinea",
  "232": "Eritrea",
  "233": "Estland",
  "231": "Etiopien",
  "242": "Fiji",
  "246": "Finland",
  "250": "Frankrig",
  "266": "Gabon",
  "270": "Gambia",
  "268": "Georgien",
  "276": "Tyskland",
  "288": "Ghana",
  "300": "Grækenland",
  "320": "Guatemala",
  "324": "Guinea",
  "328": "Guyana",
  "332": "Haiti",
  "340": "Honduras",
  "348": "Ungarn",
  "352": "Island",
  "356": "Indien",
  "360": "Indonesien",
  "364": "Iran",
  "368": "Irak",
  "372": "Irland",
  "376": "Israel",
  "380": "Italien",
  "388": "Jamaica",
  "392": "Japan",
  "400": "Jordan",
  "398": "Kasakhstan",
  "404": "Kenya",
  "408": "Nordkorea",
  "410": "Sydkorea",
  "414": "Kuwait",
  "417": "Kirgisistan",
  "418": "Laos",
  "428": "Letland",
  "422": "Libanon",
  "426": "Lesotho",
  "430": "Liberia",
  "434": "Libyen",
  "438": "Liechtenstein",
  "440": "Litauen",
  "442": "Luxembourg",
  "450": "Madagaskar",
  "454": "Malawi",
  "458": "Malaysia",
  "462": "Maldiverne",
  "466": "Mali",
  "470": "Malta",
  "484": "Mexico",
  "498": "Moldova",
  "492": "Monaco",
  "496": "Mongoliet",
  "499": "Montenegro",
  "504": "Marokko",
  "508": "Mozambique",
  "104": "Myanmar",
  "516": "Namibia",
  "524": "Nepal",
  "528": "Holland",
  "554": "New Zealand",
  "558": "Nicaragua",
  "562": "Niger",
  "566": "Nigeria",
  "578": "Norge",
  "512": "Oman",
  "586": "Pakistan",
  "591": "Panama",
  "598": "Papua Ny Guinea",
  "600": "Paraguay",
  "604": "Peru",
  "608": "Filippinerne",
  "616": "Polen",
  "620": "Portugal",
  "634": "Qatar",
  "642": "Rumænien",
  "643": "Rusland",
  "646": "Rwanda",
  "682": "Saudi-Arabien",
  "686": "Senegal",
  "688": "Serbien",
  "702": "Singapore",
  "703": "Slovakiet",
  "705": "Slovenien",
  "706": "Somalia",
  "710": "Sydafrika",
  "724": "Spanien",
  "144": "Sri Lanka",
  "729": "Sudan",
  "740": "Surinam",
  "752": "Sverige",
  "756": "Schweiz",
  "760": "Syrien",
  "158": "Taiwan",
  "762": "Tadsjikistan",
  "834": "Tanzania",
  "764": "Thailand",
  "768": "Togo",
  "780": "Trinidad og Tobago",
  "788": "Tunesien",
  "792": "Tyrkiet",
  "795": "Turkmenistan",
  "800": "Uganda",
  "804": "Ukraine",
  "784": "Forenede Arabiske Emirater",
  "826": "Storbritannien",
  "840": "USA",
  "858": "Uruguay",
  "860": "Usbekistan",
  "862": "Venezuela",
  "704": "Vietnam",
  "887": "Yemen",
  "894": "Zambia",
  "716": "Zimbabwe",
};

function getRecommendedProtection(budget: number): { included: ProtectionItem[]; next: ProtectionItem | null; totalCost: number; protectionLevel: number } {
  const included: ProtectionItem[] = [];
  let totalCost = 0;
  
  const sortedItems = [...protectionItems].sort((a, b) => a.priority - b.priority);
  
  for (const item of sortedItems) {
    if (totalCost + item.cost <= budget) {
      included.push(item);
      totalCost += item.cost;
    }
  }
  
  const nextItem = sortedItems.find(item => !included.includes(item)) || null;
  const protectionLevel = Math.min(100, (included.length / protectionItems.length) * 100);
  
  return { included, next: nextItem, totalCost, protectionLevel };
}

function getProtectionRating(level: number): { label: string; color: string } {
  if (level >= 80) return { label: "Fremragende", color: "text-chart-3" };
  if (level >= 60) return { label: "God", color: "text-chart-1" };
  if (level >= 40) return { label: "Moderat", color: "text-chart-2" };
  if (level >= 20) return { label: "Basis", color: "text-chart-5" };
  return { label: "Minimal", color: "text-muted-foreground" };
}

const disasterRiskLevels: Record<string, { level: string; percentage: number }> = {
  "840": { level: "Høj", percentage: 72 },
  "392": { level: "Meget Høj", percentage: 89 },
  "360": { level: "Meget Høj", percentage: 85 },
  "608": { level: "Høj", percentage: 78 },
  "356": { level: "Høj", percentage: 75 },
  "156": { level: "Høj", percentage: 70 },
  "076": { level: "Mellem", percentage: 55 },
  "826": { level: "Lav", percentage: 25 },
  "276": { level: "Lav", percentage: 22 },
  "250": { level: "Mellem", percentage: 35 },
  "036": { level: "Mellem", percentage: 48 },
  "208": { level: "Lav", percentage: 18 },
  "752": { level: "Lav", percentage: 15 },
  "578": { level: "Lav", percentage: 20 },
};

function getRiskInfo(countryId: string): { level: string; percentage: number } {
  return disasterRiskLevels[countryId] || { level: "Mellem", percentage: 50 };
}

function getCountryName(country: CountryData): string {
  return countryNames[country.id] || country.name;
}

export default function SummaryDashboard({ selectedCountry, budget }: SummaryDashboardProps) {
  const riskInfo = selectedCountry ? getRiskInfo(selectedCountry.id) : { level: "N/A", percentage: 0 };
  const protection = getRecommendedProtection(budget);
  const rating = getProtectionRating(protection.protectionLevel);

  return (
    <div className="space-y-4" data-testid="summary-dashboard">
      <Card className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-chart-1/10 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-chart-1" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Valgt Placering</p>
            <p className="font-medium text-foreground" data-testid="text-summary-location">
              {selectedCountry ? getCountryName(selectedCountry) : "Ingen placering valgt"}
            </p>
          </div>
        </div>
        {selectedCountry && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Risikoniveau</span>
              <Badge variant="outline" className="text-xs">
                {riskInfo.level}
              </Badge>
            </div>
            <Progress value={riskInfo.percentage} className="h-1.5 mt-2" />
          </div>
        )}
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-chart-2/10 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-chart-2" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Dit Budget</p>
            <p className="font-mono font-medium text-foreground" data-testid="text-summary-budget">
              {formatFullBudget(budget)}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-chart-3/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-chart-3" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Beskyttelsesniveau</p>
            <p className={`font-medium ${rating.color}`}>
              {rating.label} ({Math.round(protection.protectionLevel)}%)
            </p>
          </div>
        </div>
        <Progress value={protection.protectionLevel} className="h-2 mb-4" />
        
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            Anbefalet Beskyttelse ({protection.included.length} elementer)
          </p>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {protection.included.map((item) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.name}
                  className="flex items-center gap-2 text-sm"
                >
                  <CheckCircle className="w-4 h-4 text-chart-3 flex-shrink-0" />
                  <Icon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  <span className="flex-1 truncate">{item.name}</span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {formatFullBudget(item.cost)}
                  </span>
                </div>
              );
            })}
          </div>
          
          {protection.next && (
            <div className="pt-2 mt-2 border-t border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Næste opgradering:</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <AlertCircle className="w-4 h-4 text-chart-2 flex-shrink-0" />
                <protection.next.icon className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="flex-1 truncate">{protection.next.name}</span>
                <span className="text-xs font-mono">
                  +{formatFullBudget(protection.next.cost)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 pl-6">
                {protection.next.description}
              </p>
            </div>
          )}
        </div>
      </Card>

      {budget > 0 && (
        <Card className="p-4 bg-primary/5">
          <p className="text-xs text-muted-foreground mb-1">Budgeteffektivitet</p>
          <p className="text-sm text-foreground">
            Bruger <span className="font-mono font-medium">{formatFullBudget(protection.totalCost)}</span> af dit budget
            {budget > protection.totalCost && (
              <span className="text-muted-foreground">
                {" "}({formatFullBudget(budget - protection.totalCost)} tilbage)
              </span>
            )}
          </p>
        </Card>
      )}
    </div>
  );
}
