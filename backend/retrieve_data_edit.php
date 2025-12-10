<?php
// 1. Allow Access & Set Headers
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");

// 2. Database Connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "gameonix";

$conn = mysqli_connect($servername, $username, $password, $dbname);

if (!$conn) {
    die(json_encode(["status" => "error", "message" => "Connection Failed: " . mysqli_connect_error()]));
}

// 3. Check for POST Request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Invalid Request Method"]);
    exit();
}

// 4. Get Data
$match_id = mysqli_real_escape_string($conn, $_POST['match_id'] ?? '');
if (empty($match_id)) {
    echo json_encode(["status" => "error", "message" => "Match ID is required"]);
    exit();
}

// 5. Update Database
$sql = "SELECT * FROM matches 
        WHERE match_id = '$match_id'";
$result=mysqli_query($conn,$sql);

if ($result) {
    // Check if there are any rows
    if (mysqli_num_rows($result) > 0) {
        $data = array();
        
        // Loop through each row and add to array
        while($row = mysqli_fetch_assoc($result)) {
            $data[] = $row;
        }

        // Send Success JSON
        echo json_encode([
            "status" => "success",
            "count" => count($data),
            "data" => $data
        ]);
    }
}
mysqli_close($conn);



?>