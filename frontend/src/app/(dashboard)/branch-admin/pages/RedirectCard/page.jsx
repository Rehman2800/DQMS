'use client'
import { Button, Divider, Chip } from "@mui/material"
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { User, Clock, ListOrdered, Hash } from "lucide-react"

export default function Page() {
    return (
        <Card className="w-full max-w-sm bg-white shadow-xl rounded-3xl border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
            {/* Header */}
            <CardHeader className="bg-gradient-to-r from-purple-500 via-purple-600 to-purple-800 px-6 pt-6 pb-4 flex justify-between items-center text-white">
                <CardTitle className="text-xl font-semibold">
                    Counter 10
                </CardTitle>

                {/* Green status badge */}
                <Chip
                    label="Active"
                    sx={{
                        backgroundColor: '#22c55e',
                        color: 'white',
                        fontWeight: 600,
                        borderRadius: '8px',
                        fontSize: '0.8rem',
                        padding: '0 6px',
                        height: '24px',
                        boxShadow: '0 0 10px rgba(34,197,94,0.5)'
                    }}
                />
            </CardHeader>

            {/* Content */}
            <CardContent className="p-6 space-y-5">
                {/* Service Agent */}
                <div className="flex justify-between items-center text-gray-700">
                    <div className="flex items-center gap-2">
                        <User size={20} className="text-blue-500" />
                        <span className="text-lg font-medium">Service Agent</span>
                    </div>
                    <span className="font-semibold text-lg text-gray-900">Ali</span>
                </div>

                <Divider />

                {/* Queue Length */}
                <div className="flex justify-between items-center text-gray-700">
                    <div className="flex items-center gap-2">
                        <ListOrdered size={20} className="text-green-500" />
                        <span className="text-lg font-medium">Queue Length</span>
                    </div>
                    <span className="font-semibold text-lg text-gray-900">50</span>
                </div>

                <Divider />

                {/* Current Token */}
                <div className="flex justify-between items-center text-gray-700">
                    <div className="flex items-center gap-2">
                        <Hash size={20} className="text-purple-500" />
                        <span className="text-lg font-medium">Current Token</span>
                    </div>
                    <span className="font-semibold text-lg text-gray-900">34</span>
                </div>

                <Divider />

                {/* Total Wait Time */}
                <div className="flex justify-between items-center text-gray-700">
                    <div className="flex items-center gap-2">
                        <Clock size={20} className="text-orange-500" />
                        <span className="text-lg font-medium">Total Wait Time</span>
                    </div>
                    <span className="font-semibold text-lg text-gray-900">1h 20m</span>
                </div>
            </CardContent>

            {/* Footer */}
            <CardFooter className="flex justify-center pb-6">
                <Button
                    variant="contained"
                    sx={{
                        background: 'linear-gradient(90deg, #7e22ce, #6d28d9)',
                        color: 'white',
                        textTransform: 'none',
                        fontSize: '1rem',
                        borderRadius: '0.75rem',
                        padding: '10px 28px',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            background: 'linear-gradient(90deg, #6d28d9, #5b21b6)',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 8px 20px rgba(125, 0, 255, 0.3)',
                        },
                    }}
                >
                    Assign Token
                </Button>
            </CardFooter>
        </Card>
    )
}
