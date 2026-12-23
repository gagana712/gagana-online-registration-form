<?php
// submit.php
// Receives the registration form, checks the data again on the server
// and displays the details in a formatted page.
date_default_timezone_set('Asia/Kolkata');
// small function to print user data safely on the page
function e($text) {
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}
// the page must be opened only through the form (POST method)
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}
// ---------- 1. get the values ----------
function field($name) {
    return isset($_POST[$name]) ? trim($_POST[$name]) : '';
}
$fullname      = field('fullname');
$fathername    = field('fathername');
$dob           = field('dob');
$gender        = field('gender');
$bloodgroup    = field('bloodgroup');
$nationality   = field('nationality');
$email         = field('email');
$mobile        = field('mobile');
$parentmobile  = field('parentmobile');
$address       = field('address');
$city          = field('city');
$state         = field('state');
$pin           = field('pin');
$qualification = field('qualification');
$institution   = field('institution');
$board         = field('board');
$passyear      = field('passyear');
$percentage    = field('percentage');
$course        = field('course');
$entrance      = field('entrance');
$skills        = (isset($_POST['skills']) && is_array($_POST['skills'])) ? $_POST['skills'] : array();
$level         = field('level');
$project       = field('project');
$projecttitle  = field('projecttitle');
$reason        = field('reason');
$terms         = field('terms');
// allowed values for the drop-down lists and options
$genders     = array('Female', 'Male', 'Other');
$bloods      = array('', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-');
$quals       = array('12th / PUC', 'Diploma', 'Other');
$boards      = array('State Board', 'CBSE', 'ICSE', 'Other');
$courses     = array('Computer Science and Engineering', 'Information Science and Engineering',
                     'Electronics and Communication Engineering', 'Mechanical Engineering', 'Civil Engineering');
$exams       = array('KCET', 'COMEDK', 'JEE Main', 'None');
$skillList   = array('HTML & CSS', 'JavaScript', 'Python', 'Java', 'C', 'PHP');
$levels      = array('Beginner', 'Intermediate', 'Advanced');
$states      = array('Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
                     'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
                     'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh',
                     'Uttarakhand', 'West Bengal');
$skills = array_values(array_intersect($skills, $skillList));
// ---------- 2. validation ----------
$errors = array();
$nameRule = "/^[A-Za-z][A-Za-z .'-]{1,59}$/";
if (!preg_match($nameRule, $fullname))   { $errors[] = 'Full name should contain only letters and spaces.'; }
if (!preg_match($nameRule, $fathername)) { $errors[] = 'Father / guardian name should contain only letters and spaces.'; }
$dobDate = DateTime::createFromFormat('Y-m-d', $dob);
$age = 0;
if (!$dobDate || $dobDate->format('Y-m-d') !== $dob) {
    $errors[] = 'Date of birth is not valid.';
} elseif ($dobDate > new DateTime('today')) {
    $errors[] = 'Date of birth cannot be in the future.';
} else {
    $age = $dobDate->diff(new DateTime('today'))->y;
    if ($age < 15) { $errors[] = 'Age must be at least 15 years.'; }
}
if (!in_array($gender, $genders, true))      { $errors[] = 'Please select a gender.'; }
if (!in_array($bloodgroup, $bloods, true))   { $errors[] = 'Blood group is not valid.'; }
if (!preg_match('/^[A-Za-z ]{3,30}$/', $nationality)) { $errors[] = 'Nationality should contain only letters.'; }
if (!filter_var($email, FILTER_VALIDATE_EMAIL))      { $errors[] = 'Email address is not valid.'; }
if (!preg_match('/^[6-9][0-9]{9}$/', $mobile))       { $errors[] = 'Mobile number must be 10 digits.'; }
if ($parentmobile !== '' && !preg_match('/^[6-9][0-9]{9}$/', $parentmobile)) {
    $errors[] = "Parent's mobile number must be 10 digits.";
}
if (strlen($address) < 10 || strlen($address) > 150) { $errors[] = 'Address must be 10 to 150 characters.'; }
if (!preg_match('/^[A-Za-z .-]{2,40}$/', $city))     { $errors[] = 'City should contain only letters.'; }
if (!in_array($state, $states, true))                { $errors[] = 'Please select a state.'; }
if (!preg_match('/^[1-9][0-9]{5}$/', $pin))          { $errors[] = 'PIN code must be 6 digits.'; }
if (!in_array($qualification, $quals, true))   { $errors[] = 'Please select your last qualification.'; }
if (strlen($institution) < 3 || strlen($institution) > 80) { $errors[] = 'School / college name is not valid.'; }
if (!in_array($board, $boards, true))          { $errors[] = 'Please select a board / university.'; }
if (!preg_match('/^[0-9]{4}$/', $passyear) || $passyear < 2000 || $passyear > (int) date('Y')) {
    $errors[] = 'Year of passing is not valid.';
}
if (!preg_match('/^[0-9]{1,3}(\.[0-9]{1,2})?$/', $percentage) || $percentage < 35 || $percentage > 100) {
    $errors[] = 'Percentage must be between 35 and 100.';
}
if (!in_array($course, $courses, true))        { $errors[] = 'Please select a course.'; }
if (!in_array($entrance, $exams, true))        { $errors[] = 'Please select an entrance exam option.'; }
if (count($skills) == 0)                       { $errors[] = 'Select at least one skill.'; }
if (!in_array($level, $levels, true))          { $errors[] = 'Please select your skill level.'; }
if ($project !== 'Yes' && $project !== 'No')   { $errors[] = 'Please answer the project question.'; }
if ($project === 'Yes' && (strlen($projecttitle) < 3 || strlen($projecttitle) > 80)) {
    $errors[] = 'Project title is required (3 to 80 characters).';
}
if (strlen($reason) < 10 || strlen($reason) > 150) { $errors[] = 'Reason must be 10 to 150 characters.'; }
if ($terms !== 'yes')                          { $errors[] = 'Please accept the confirmation.'; }
// ---------- 3. extra details for display ----------
$regId   = 'REG' . date('Ymd') . '-' . strtoupper(substr(md5(uniqid('', true)), 0, 5));
$sentOn  = date('d M Y, h:i A');
// function to print one row of a table
function row($label, $value) {
    echo '<tr><th>' . e($label) . '</th><td>' . $value . '</td></tr>' . "\n";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?php echo count($errors) ? 'Registration Errors' : 'Registration Successful'; ?></title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="box wide">
  <div class="top">
    <h1>Online Registration Form</h1>
    <p><?php echo count($errors) ? 'Some details are not correct' : 'Registration Details'; ?></p>
  </div>
  <div class="res rt">
<?php if (count($errors) > 0): ?>
    <div class="bad">Registration failed. Please correct the following:</div>
    <ul class="errlist">
<?php foreach ($errors as $err) { echo '      <li>' . e($err) . "</li>\n"; } ?>
    </ul>
    <br>
    <a href="javascript:history.back()" class="btn">Go Back</a>
<?php else: ?>
    <div class="ok">Registration Successful! Thank you, <?php echo e($fullname); ?>.</div>
    <p class="note">Registration ID: <b><?php echo e($regId); ?></b> &nbsp;|&nbsp; Submitted on <?php echo e($sentOn); ?></p>
    <h3>Personal Details</h3>
    <table>
<?php
      row('Full Name', e($fullname));
      row('Father / Guardian', e($fathername));
      row('Date of Birth', e($dobDate->format('d F Y')) . ' (Age: ' . $age . ' years)');
      row('Gender', e($gender));
      row('Blood Group', $bloodgroup === '' ? '-' : e($bloodgroup));
      row('Nationality', e($nationality));
?>
    </table>
    <h3>Contact and Address</h3>
    <table>
<?php
      row('Email', e($email));
      row('Mobile', '+91 ' . e($mobile));
      row("Parent's Mobile", $parentmobile === '' ? '-' : '+91 ' . e($parentmobile));
      row('Address', nl2br(e($address)) . '<br>' . e($city) . ', ' . e($state) . ' - ' . e($pin));
?>
    </table>
    <h3>Academic Details</h3>
    <table>
<?php
      row('Last Qualification', e($qualification) . ' - ' . e($institution) . ' (' . e($board) . ')');
      row('Year of Passing', e($passyear));
      row('Percentage', e($percentage) . ' %');
      row('Entrance Exam', e($entrance));
      row('Course Applied For', e($course));
?>
    </table>
    <h3>Skills and Interests</h3>
    <table>
<?php
      row('Skills', e(implode(', ', $skills)));
      row('Skill Level', e($level));
      row('Previous Project', $project === 'Yes' ? 'Yes - ' . e($projecttitle) : 'No');
      row('Reason for Joining', nl2br(e($reason)));
?>
    </table>
    <br>
    <button class="btn" onclick="window.print()">Print</button>
    <a href="index.html" class="btn2">New Registration</a>
<?php endif; ?>
  </div>
</div>
</body>
</html>