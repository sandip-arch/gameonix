<?php
// 1. Allow Access & Set Headers
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");

// 2. Database Connection (Basic / Procedural)
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "gameonix"; // Ensure this matches your DB name

$conn = mysqli_connect($servername, $username, $password, $dbname);

// Check connection
if (!$conn) {
    die(json_encode(["status" => "error", "message" => "Database Connection Failed: " . mysqli_connect_error()]));
}

// 3. Check if Request is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Invalid Request Method. Use POST."]);
    exit();
}

// 4. Capture Data from $_POST
// These keys match the 'name' attributes in your HTML form
$game_name = mysqli_real_escape_string($conn, $_POST['game_name'] ?? '');
$match_title = mysqli_real_escape_string($conn, $_POST['match_title'] ?? '');
$match_desc = mysqli_real_escape_string($conn, $_POST['match_description'] ?? '');
$match_date = mysqli_real_escape_string($conn, $_POST['match_date'] ?? '');
$team_format = mysqli_real_escape_string($conn, $_POST['teamFormat'] ?? 'Solo');
$perspective = mysqli_real_escape_string($conn, $_POST['perspective'] ?? 'TPP');
$map_name = mysqli_real_escape_string($conn, $_POST['map_name'] ?? '');
$total_spots = mysqli_real_escape_string($conn, $_POST['total_spots'] ?? '0');
$prize_type = mysqli_real_escape_string($conn, $_POST['prizeType'] ?? '');
$username= mysqli_real_escape_string($conn, $_POST['username'] ?? '');
// New Fields for Visibility & Access
$access_level = mysqli_real_escape_string($conn, $_POST['access_level'] ?? 'all_users');
$display_loc = mysqli_real_escape_string($conn, $_POST['display_location'] ?? 'in_app');

// Handle Prize Logic
$kill_prize = (float)($_POST['kill_prize'] ?? 0);
$rank_prizes_json = "NULL"; // Default for SQL

if ($prize_type === 'by_rank') {
    // rank_prize is an array because the input name is rank_prize[]
    if (isset($_POST['rank_prize']) && is_array($_POST['rank_prize'])) {
        // Encode array to JSON string
        $json_str = json_encode($_POST['rank_prize']);
        // Escape JSON string for SQL safety
        $rank_prizes_json = "'" . mysqli_real_escape_string($conn, $json_str) . "'";
    }
}

// 5. Generate a Unique Match ID (e.g., M-65A2B)
$match_id = "M-" . strtoupper(substr(md5(uniqid()), 0, 5));

// 6. Insert Into Database
// Updated to match the new schema structure
$sql = "INSERT INTO matches 
        ( match_title, match_description, game_name, map_name, match_date, team_format, perspective, total_spots, access_level, display_location, prize_type, kill_prize, rank_prizes,username, status)
        VALUES 
        ( '$match_title', '$match_desc', '$game_name', '$map_name', '$match_date', '$team_format', '$perspective', '$total_spots', '$access_level', '$display_loc', '$prize_type', '$kill_prize', $rank_prizes_json,'$username', 'pending')";

if (mysqli_query($conn, $sql)) {
    // 7. Success Response
    echo json_encode([
        "status" => "success",
        "message" => "Match created successfully!",
        "new_match_id" => $match_id,
        "debug_received_data" => $_POST // This lets you see exactly what arrived in Console
    ]);
} else {
    // 8. SQL Error Response
    echo json_encode([
        "status" => "error", 
        "message" => "SQL Error: " . mysqli_error($conn)
    ]);
}

mysqli_close($conn);
?>