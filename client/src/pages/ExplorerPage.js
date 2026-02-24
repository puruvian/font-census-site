import {
    Box,
    Flex,
    Text,
    Badge,
    Heading,
    VStack,
    HStack,
    Select,
    Button,
    Divider,
    Spinner,
    Center,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
    Sector,
} from "recharts";
import {
    TYPEFACE_STYLES,
    LETTERING_ONTOLOGIES,
    PLACEMENTS,
    MESSAGE_FUNCTIONS,
} from "../constants";
import MapView from "../components/MapView";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const API_URL = process.env.REACT_APP_API_URL;

// Color schemes for the charts
const barColors = [
    "#8884d8",
    "#83a6ed",
    "#8dd1e1",
    "#82ca9d",
    "#a4de6c",
    "#d0ed57",
];
const pieColors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

export default function ExplorerPage() {
    const [view, setView] = useState("municipality");
    const [selectedMunicipality, setSelectedMunicipality] =
        useState("All Municipalities");
    const [selectedFeature, setSelectedFeature] = useState("typeface");
    const [selectedSubFeature, setSelectedSubFeature] = useState(null);
    const [municipalities, setMunicipalities] = useState([]);

    const [activePieIndex, setActivePieIndex] = useState(0);
    const [typefaceData, setTypefaceData] = useState([]);
    const [letteringData, setLetteringData] = useState([]);
    const [messageFunctionData, setMessageFunctionData] = useState([]);
    const [placementData, setPlacementData] = useState([]);
    const [covidData, setCovidData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [apiAvailable, setApiAvailable] = useState(true);

    // Fetch municipalities
    useEffect(() => {
        const fetchMunicipalities = async () => {
            try {
                const response = await fetch(`${API_URL}/api/municipalities`);
                if (!response.ok) throw new Error("Failed");
                const data = await response.json();
                setMunicipalities(data);
                setApiAvailable(true);
            } catch (error) {
                console.error("Error fetching municipalities:", error);
                setApiAvailable(false);
            }
        };
        fetchMunicipalities();
    }, []);

    // Fetch all stats when municipality changes
    useEffect(() => {
        const fetchStats = async () => {
            if (!selectedMunicipality || !apiAvailable) return;

            setIsLoading(true);
            try {
                const baseUrl = API_URL;
                const muniParam =
                    selectedMunicipality === "All Municipalities"
                        ? ""
                        : `/${selectedMunicipality}`;

                const [
                    typefaceRes,
                    letteringRes,
                    messageFuncRes,
                    placementRes,
                    covidRes,
                ] = await Promise.all([
                    fetch(`${baseUrl}/api/stats/typeface${muniParam}`),
                    fetch(`${baseUrl}/api/stats/lettering-ontology${muniParam}`),
                    fetch(`${baseUrl}/api/stats/message-function${muniParam}`),
                    fetch(`${baseUrl}/api/stats/placement${muniParam}`),
                    fetch(`${baseUrl}/api/stats/covid${muniParam}`),
                ]);

                if (typefaceRes.ok) {
                    const data = await typefaceRes.json();
                    setTypefaceData(
                        data.map((item) => ({
                            typeface: item._id,
                            count: item.count,
                        }))
                    );
                }

                if (letteringRes.ok) {
                    const data = await letteringRes.json();
                    const processed = data.reduce((acc, item) => {
                        const ontology = item._id;
                        if (LETTERING_ONTOLOGIES.includes(ontology)) {
                            acc.push({ ontology, count: item.count });
                        } else {
                            const idx = acc.findIndex(
                                (x) => x.ontology === "Other"
                            );
                            if (idx === -1) {
                                acc.push({ ontology: "Other", count: item.count });
                            } else {
                                acc[idx].count += item.count;
                            }
                        }
                        return acc;
                    }, []);
                    setLetteringData(processed);
                }

                if (messageFuncRes.ok) {
                    const data = await messageFuncRes.json();
                    setMessageFunctionData(
                        data.map((item) => ({
                            function: item._id,
                            count: item.count,
                        }))
                    );
                }

                if (placementRes.ok) {
                    const data = await placementRes.json();
                    setPlacementData(
                        data.map((item) => ({
                            placement: item._id,
                            count: item.count,
                        }))
                    );
                }

                if (covidRes.ok) {
                    const data = await covidRes.json();
                    setCovidData(
                        data.map((item) => ({
                            category: item._id
                                ? "COVID Related"
                                : "Not COVID Related",
                            count: item.count,
                        }))
                    );
                }
            } catch (error) {
                console.error("Error fetching stats:", error);
                setApiAvailable(false);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStats();
    }, [selectedMunicipality, apiAvailable]);

    // Custom tooltip
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <Box bg="white" p={3} borderRadius="md" boxShadow="md">
                    <Text fontWeight="bold">{label}</Text>
                    <Text color={payload[0].color || "#8884d8"}>
                        Count: {payload[0].value}
                    </Text>
                </Box>
            );
        }
        return null;
    };

    const onPieEnter = (_, index) => {
        setActivePieIndex(index);
    };

    const renderActiveShape = (props) => {
        const {
            cx,
            cy,
            innerRadius,
            outerRadius,
            startAngle,
            endAngle,
            fill,
            payload,
            percent,
            value,
        } = props;

        return (
            <g>
                <text x={cx} y={cy} dy={-20} textAnchor="middle" fill="#333">
                    {payload.category}
                </text>
                <text
                    x={cx}
                    y={cy}
                    dy={8}
                    textAnchor="middle"
                    fill="#333"
                    fontSize={16}
                    fontWeight="bold"
                >
                    {value}
                </text>
                <text x={cx} y={cy} dy={25} textAnchor="middle" fill="#999">
                    {`(${(percent * 100).toFixed(2)}%)`}
                </text>
                <Sector
                    cx={cx}
                    cy={cy}
                    innerRadius={innerRadius}
                    outerRadius={outerRadius + 10}
                    startAngle={startAngle}
                    endAngle={endAngle}
                    fill={fill}
                />
                <Sector
                    cx={cx}
                    cy={cy}
                    startAngle={startAngle}
                    endAngle={endAngle}
                    innerRadius={outerRadius + 12}
                    outerRadius={outerRadius + 16}
                    fill={fill}
                />
            </g>
        );
    };

    // Chart card wrapper
    const ChartCard = ({ title, total, colorScheme, children }) => (
        <Box
            flex={1}
            bg="white"
            borderRadius="2xl"
            p={6}
            boxShadow="0 4px 24px rgba(0, 12, 92, 0.06)"
            overflow="hidden"
            border="1px solid rgba(0, 12, 92, 0.04)"
        >
            <Heading
                size="md"
                mb={3}
                color="#000C5C"
                fontFamily="'Inter', sans-serif"
            >
                {title}
            </Heading>
            <Badge mb={4} colorScheme={colorScheme}>
                Total: {total}
            </Badge>
            {children}
        </Box>
    );

    return (
        <Box>
            {/* Header */}
            <Box
                bgGradient="linear(to-br, #A5B2CE, #8D9BB8)"
                py={{ base: 10, md: 16 }}
                textAlign="center"
            >
                <VStack maxW="800px" mx="auto" px={6} spacing={4}>
                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Text
                            fontSize="xs"
                            fontWeight="700"
                            textTransform="uppercase"
                            letterSpacing="4px"
                            color="#000C5C"
                            mb={2}
                        >
                            Interactive Data
                        </Text>
                        <Heading
                            size="2xl"
                            color="#000C5C"
                            fontFamily="'Playfair Display', serif"
                            fontWeight="800"
                        >
                            Explorer
                        </Heading>
                    </MotionBox>
                </VStack>
            </Box>

            {/* Controls */}
            <Box bg="#F7ECE7" borderBottom="1px solid rgba(0,12,92,0.08)">
                <Flex
                    maxW="1400px"
                    mx="auto"
                    px={6}
                    py={4}
                    wrap="wrap"
                    gap={4}
                    align="center"
                >
                    {/* View Toggle */}
                    <HStack spacing={2}>
                        <Text
                            fontSize="sm"
                            fontWeight="600"
                            color="#000C5C"
                        >
                            View:
                        </Text>
                        <Button
                            size="sm"
                            borderRadius="full"
                            variant={
                                view === "municipality" ? "brand" : "brandOutline"
                            }
                            onClick={() => setView("municipality")}
                        >
                            Charts
                        </Button>
                        <Button
                            size="sm"
                            borderRadius="full"
                            variant={view === "map" ? "brand" : "brandOutline"}
                            onClick={() => setView("map")}
                        >
                            Map
                        </Button>
                    </HStack>

                    <Divider
                        orientation="vertical"
                        h="30px"
                        borderColor="gray.300"
                        display={{ base: "none", md: "block" }}
                    />

                    {/* Municipality selection for chart view */}
                    {view === "municipality" && (
                        <HStack spacing={2}>
                            <Text
                                fontSize="sm"
                                fontWeight="600"
                                color="#000C5C"
                            >
                                Municipality:
                            </Text>
                            <Select
                                value={selectedMunicipality}
                                onChange={(e) =>
                                    setSelectedMunicipality(e.target.value)
                                }
                                w="220px"
                                size="sm"
                                borderRadius="lg"
                                bg="white"
                            >
                                <option value="All Municipalities">
                                    All Municipalities
                                </option>
                                {municipalities.map((muni) => (
                                    <option key={muni} value={muni}>
                                        {muni}
                                    </option>
                                ))}
                            </Select>
                        </HStack>
                    )}

                    {/* Feature / Sub-feature for map view */}
                    {view === "map" && (
                        <>
                            <HStack spacing={2}>
                                <Text
                                    fontSize="sm"
                                    fontWeight="600"
                                    color="#000C5C"
                                >
                                    Feature:
                                </Text>
                                <Select
                                    value={selectedFeature}
                                    onChange={(e) => {
                                        setSelectedFeature(e.target.value);
                                        setSelectedSubFeature(null);
                                    }}
                                    w="180px"
                                    size="sm"
                                    borderRadius="lg"
                                    bg="white"
                                >
                                    <option value="typeface">
                                        Typeface Style
                                    </option>
                                    <option value="lettering">
                                        Lettering Ontology
                                    </option>
                                    <option value="message">
                                        Message Function
                                    </option>
                                    <option value="placement">Placement</option>
                                    <option value="covid">COVID Related</option>
                                </Select>
                            </HStack>
                            <HStack spacing={2}>
                                <Text
                                    fontSize="sm"
                                    fontWeight="600"
                                    color="#000C5C"
                                >
                                    Sub-feature:
                                </Text>
                                <Select
                                    value={selectedSubFeature || ""}
                                    onChange={(e) =>
                                        setSelectedSubFeature(e.target.value)
                                    }
                                    w="180px"
                                    size="sm"
                                    borderRadius="lg"
                                    bg="white"
                                >
                                    <option value="">Select...</option>
                                    {selectedFeature === "typeface" &&
                                        TYPEFACE_STYLES.map((s) => (
                                            <option key={s} value={s}>
                                                {s}
                                            </option>
                                        ))}
                                    {selectedFeature === "lettering" &&
                                        LETTERING_ONTOLOGIES.map((o) => (
                                            <option key={o} value={o}>
                                                {o}
                                            </option>
                                        ))}
                                    {selectedFeature === "message" &&
                                        MESSAGE_FUNCTIONS.map((f) => (
                                            <option key={f} value={f}>
                                                {f}
                                            </option>
                                        ))}
                                    {selectedFeature === "placement" &&
                                        PLACEMENTS.map((p) => (
                                            <option key={p} value={p}>
                                                {p}
                                            </option>
                                        ))}
                                    {selectedFeature === "covid" && (
                                        <>
                                            <option value="COVID-Related">
                                                COVID-Related
                                            </option>
                                            <option value="Non-COVID">
                                                Non-COVID
                                            </option>
                                        </>
                                    )}
                                </Select>
                            </HStack>
                        </>
                    )}
                </Flex>
            </Box>

            {/* Main Content */}
            <Box bg="#F7ECE7" minH="70vh" py={8}>
                <Box maxW="1400px" mx="auto" px={6}>
                    {!apiAvailable ? (
                        <Center py={20}>
                            <VStack spacing={4}>
                                <Box
                                    w="64px"
                                    h="64px"
                                    borderRadius="full"
                                    bg="rgba(0, 12, 92, 0.08)"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    fontSize="2xl"
                                >
                                    📊
                                </Box>
                                <Heading
                                    size="md"
                                    color="#000C5C"
                                    fontFamily="'Inter', sans-serif"
                                >
                                    Data Explorer
                                </Heading>
                                <Text
                                    color="gray.500"
                                    maxW="400px"
                                    textAlign="center"
                                    lineHeight="1.7"
                                >
                                    Connect to the database to explore
                                    interactive charts and map visualizations of
                                    urban typography data. Configure your{" "}
                                    <code>MONGODB_URI</code> in the server{" "}
                                    <code>.env</code> file to get started.
                                </Text>
                            </VStack>
                        </Center>
                    ) : isLoading ? (
                        <Center py={20}>
                            <Spinner
                                size="xl"
                                color="#000C5C"
                                thickness="4px"
                            />
                        </Center>
                    ) : view === "municipality" ? (
                        <VStack spacing={6} w="full">
                            <Heading
                                size="xl"
                                color="#000C5C"
                                fontFamily="'Playfair Display', serif"
                                textAlign="center"
                            >
                                Typography Analysis of {selectedMunicipality}
                            </Heading>

                            {/* First row */}
                            <Flex
                                direction={{ base: "column", lg: "row" }}
                                gap={6}
                                w="full"
                            >
                                <ChartCard
                                    title="Typeface Distribution"
                                    total={typefaceData.reduce(
                                        (t, d) => t + d.count,
                                        0
                                    )}
                                    colorScheme="purple"
                                >
                                    <ResponsiveContainer
                                        width="100%"
                                        height={300}
                                    >
                                        <BarChart
                                            data={typefaceData}
                                            margin={{
                                                top: 20,
                                                right: 30,
                                                left: 20,
                                                bottom: 40,
                                            }}
                                        >
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="#f0f0f0"
                                            />
                                            <XAxis
                                                dataKey="typeface"
                                                angle={-45}
                                                textAnchor="end"
                                                height={60}
                                            />
                                            <YAxis />
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Legend verticalAlign="top" />
                                            <Bar
                                                dataKey="count"
                                                name="Number of Occurrences"
                                                radius={[5, 5, 0, 0]}
                                            >
                                                {typefaceData.map(
                                                    (entry, index) => (
                                                        <Cell
                                                            key={`cell-${index}`}
                                                            fill={
                                                                barColors[
                                                                index %
                                                                barColors.length
                                                                ]
                                                            }
                                                        />
                                                    )
                                                )}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </ChartCard>

                                <ChartCard
                                    title="Lettering Classifications"
                                    total={letteringData.reduce(
                                        (t, d) => t + d.count,
                                        0
                                    )}
                                    colorScheme="blue"
                                >
                                    <ResponsiveContainer
                                        width="100%"
                                        height={300}
                                    >
                                        <BarChart
                                            data={letteringData}
                                            margin={{
                                                top: 20,
                                                right: 30,
                                                left: 20,
                                                bottom: 40,
                                            }}
                                        >
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="#f0f0f0"
                                            />
                                            <XAxis
                                                dataKey="ontology"
                                                angle={-45}
                                                textAnchor="end"
                                                height={60}
                                            />
                                            <YAxis />
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Legend verticalAlign="top" />
                                            <Bar
                                                dataKey="count"
                                                name="Number of Typefaces"
                                                radius={[5, 5, 0, 0]}
                                            >
                                                {letteringData.map(
                                                    (entry, index) => (
                                                        <Cell
                                                            key={`cell-${index}`}
                                                            fill={
                                                                barColors[
                                                                index %
                                                                barColors.length
                                                                ]
                                                            }
                                                        />
                                                    )
                                                )}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </ChartCard>
                            </Flex>

                            {/* Second row */}
                            <Flex
                                direction={{ base: "column", lg: "row" }}
                                gap={6}
                                w="full"
                            >
                                <ChartCard
                                    title="Message Functions"
                                    total={messageFunctionData.reduce(
                                        (t, d) => t + d.count,
                                        0
                                    )}
                                    colorScheme="green"
                                >
                                    <ResponsiveContainer
                                        width="100%"
                                        height={300}
                                    >
                                        <BarChart
                                            data={messageFunctionData}
                                            margin={{
                                                top: 20,
                                                right: 30,
                                                left: 20,
                                                bottom: 40,
                                            }}
                                        >
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="#f0f0f0"
                                            />
                                            <XAxis
                                                dataKey="function"
                                                angle={-45}
                                                textAnchor="end"
                                                height={60}
                                            />
                                            <YAxis />
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Legend verticalAlign="top" />
                                            <Bar
                                                dataKey="count"
                                                name="Number of Typefaces"
                                                radius={[5, 5, 0, 0]}
                                            >
                                                {messageFunctionData.map(
                                                    (entry, index) => (
                                                        <Cell
                                                            key={`cell-${index}`}
                                                            fill={
                                                                barColors[
                                                                index %
                                                                barColors.length
                                                                ]
                                                            }
                                                        />
                                                    )
                                                )}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </ChartCard>

                                <ChartCard
                                    title="Placement Distribution"
                                    total={placementData.reduce(
                                        (t, d) => t + d.count,
                                        0
                                    )}
                                    colorScheme="teal"
                                >
                                    <ResponsiveContainer
                                        width="100%"
                                        height={300}
                                    >
                                        <BarChart
                                            data={placementData}
                                            margin={{
                                                top: 20,
                                                right: 30,
                                                left: 20,
                                                bottom: 40,
                                            }}
                                        >
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="#f0f0f0"
                                            />
                                            <XAxis
                                                dataKey="placement"
                                                angle={-45}
                                                textAnchor="end"
                                                height={60}
                                            />
                                            <YAxis />
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Legend verticalAlign="top" />
                                            <Bar
                                                dataKey="count"
                                                name="Number of Typefaces"
                                                radius={[5, 5, 0, 0]}
                                            >
                                                {placementData.map(
                                                    (entry, index) => (
                                                        <Cell
                                                            key={`cell-${index}`}
                                                            fill={
                                                                barColors[
                                                                index %
                                                                barColors.length
                                                                ]
                                                            }
                                                        />
                                                    )
                                                )}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </ChartCard>

                                <ChartCard
                                    title="COVID-Related Signage"
                                    total={covidData.reduce(
                                        (t, d) => t + d.count,
                                        0
                                    )}
                                    colorScheme="orange"
                                >
                                    <ResponsiveContainer
                                        width="100%"
                                        height={300}
                                    >
                                        <PieChart>
                                            <Pie
                                                activeIndex={activePieIndex}
                                                activeShape={renderActiveShape}
                                                data={covidData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                dataKey="count"
                                                nameKey="category"
                                                onMouseEnter={onPieEnter}
                                            >
                                                {covidData.map(
                                                    (entry, index) => (
                                                        <Cell
                                                            key={`cell-${index}`}
                                                            fill={
                                                                pieColors[
                                                                index %
                                                                pieColors.length
                                                                ]
                                                            }
                                                        />
                                                    )
                                                )}
                                            </Pie>
                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </ChartCard>
                            </Flex>
                        </VStack>
                    ) : (
                        <VStack spacing={6} w="full">
                            <Heading
                                size="xl"
                                color="#000C5C"
                                fontFamily="'Playfair Display', serif"
                                textAlign="center"
                            >
                                Geographic Map View
                            </Heading>
                            <Box
                                w="full"
                                h="calc(100vh - 320px)"
                                borderRadius="2xl"
                                overflow="hidden"
                                boxShadow="0 4px 24px rgba(0, 12, 92, 0.08)"
                            >
                                <MapView
                                    feature={selectedFeature}
                                    subFeature={selectedSubFeature}
                                    view={view}
                                />
                            </Box>
                        </VStack>
                    )}
                </Box>
            </Box>
        </Box>
    );
}
